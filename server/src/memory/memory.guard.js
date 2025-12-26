export function needsChatHistory(message = "") {
  return /again|continue|earlier|as i said/i.test(message.toLowerCase());
}
