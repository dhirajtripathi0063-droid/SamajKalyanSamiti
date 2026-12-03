import mongoose from 'mongoose';
import dns from 'dns';

const GOOGLE_CLOUDFLARE_DNS = ['8.8.8.8', '1.1.1.1', '8.8.4.4'];

function applyReliableDnsServers() {
  try {
    dns.setServers(GOOGLE_CLOUDFLARE_DNS);
  } catch {
    // Ignore if unsupported by runtime
  }
  try {
    dns.promises.setServers(GOOGLE_CLOUDFLARE_DNS);
  } catch {
    // Ignore if unsupported by runtime
  }
}

applyReliableDnsServers();

/**
 * Resolves a mongodb+srv:// URI via an explicit Google/Cloudflare DNS Resolver
 * if the OS/ISP default DNS refuses SRV queries on Windows.
 */
async function resolveSrvUri(srvUri: string): Promise<string> {
  const parsed = new URL(srvUri);
  const resolver = new dns.promises.Resolver();
  resolver.setServers(GOOGLE_CLOUDFLARE_DNS);

  const srvRecords = await resolver.resolveSrv(`_mongodb._tcp.${parsed.hostname}`);
  if (!srvRecords.length) {
    throw new Error(`No SRV records found for ${parsed.hostname}`);
  }

  let txtParams = '';
  try {
    const txtRecords = await resolver.resolveTxt(parsed.hostname);
    txtParams = txtRecords.map((parts) => parts.join('')).join('&');
  } catch {
    // TXT records are optional
  }

  const hosts = srvRecords.map((r) => `${r.name}:${r.port}`).join(',');
  const auth = parsed.username
    ? `${encodeURIComponent(decodeURIComponent(parsed.username))}:${encodeURIComponent(
        decodeURIComponent(parsed.password)
      )}@`
    : '';

  const queryParams = new URLSearchParams(txtParams);
  parsed.searchParams.forEach((value, key) => {
    queryParams.set(key, value);
  });
  if (!queryParams.has('tls') && !queryParams.has('ssl')) {
    queryParams.set('tls', 'true');
  }

  const dbPath = parsed.pathname && parsed.pathname !== '/' ? parsed.pathname : '/samaj_kalyan_db';
  return `mongodb://${auth}${hosts}${dbPath}?${queryParams.toString()}`;
}

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongooseCache || { conn: null, promise: null };

if (!global.mongooseCache) {
  global.mongooseCache = cached;
}

export async function connectToDatabase(): Promise<typeof mongoose> {
  const MONGODB_URI = process.env.MONGODB_URI;
  if (!MONGODB_URI) {
    throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
  }

  if (cached.conn) {
    return cached.conn;
  }

  applyReliableDnsServers();

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      dbName: 'samaj_kalyan_db',
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    };

    cached.promise = mongoose
      .connect(MONGODB_URI, opts)
      .catch(async (err) => {
        if (MONGODB_URI.startsWith('mongodb+srv://') && String(err?.message).includes('querySrv')) {
          const directUri = await resolveSrvUri(MONGODB_URI);
          return mongoose.connect(directUri, opts);
        }
        throw err;
      })
      .then((m) => {
        console.log('MongoDB Atlas connected successfully to database: samaj_kalyan_db');
        return m;
      })
      .catch((err) => {
        console.error('MongoDB Atlas connection error:', err.message);
        cached.promise = null;
        throw err;
      });
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (e) {
    cached.promise = null;
    throw e;
  }
}
