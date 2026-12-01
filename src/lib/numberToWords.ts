export function numberToIndianWords(num: number): string {
  if (num === 0) return 'Zero Rupees Only';

  const a = [
    '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
    'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'
  ];
  const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  function inWords(n: number): string {
    if (n < 20) return a[n];
    const digit = n % 10;
    return `${b[Math.floor(n / 10)]}${digit ? ' ' + a[digit] : ''}`;
  }

  let str = '';
  const crore = Math.floor(num / 10000000);
  num %= 10000000;
  const lakh = Math.floor(num / 100000);
  num %= 100000;
  const thousand = Math.floor(num / 1000);
  num %= 1000;
  const hundred = Math.floor(num / 100);
  const remainder = num % 100;

  if (crore > 0) str += `${inWords(crore)} Crore `;
  if (lakh > 0) str += `${inWords(lakh)} Lakh `;
  if (thousand > 0) str += `${inWords(thousand)} Thousand `;
  if (hundred > 0) str += `${inWords(hundred)} Hundred `;
  if (remainder > 0) {
    if (str !== '') str += 'and ';
    str += `${inWords(remainder)} `;
  }

  return `Rupees ${str.trim()} Only`;
}
