document.getElementById("process").addEventListener("click", () => {
  const option = document.getElementById("option").value;
  const message = document.getElementById("message").value;
  const key = document.getElementById("key").value;
  const output = document.getElementById("output");

  output.classList.remove("typing");

  let result = "";
  switch (option) {
    case "cesar-encrypt":
      result = cesarEncrypt(message, parseInt(key));
      break;
    case "cesar-decrypt":
      result = cesarDecrypt(message, key ? parseInt(key) : null);
      break;
    case "vigenere-encrypt":
      result = vigenereEncrypt(message, key);
      break;
    case "vigenere-decrypt":
      result = vigenereDecrypt(message, key);
      break;
    default:
      result = "Opción no válida.";
  }

  output.textContent = result;
});

// === CIFRADO CÉSAR ===
function cesarEncrypt(text, key) {
  return text
    .split("")
    .map((char) => shiftCharCesar(char, key))
    .join("");
}

function shiftCharCesar(char, key) {
  const isUpper = char >= "A" && char <= "Z";
  const isLower = char >= "a" && char <= "z";
  if (!isUpper && !isLower) return char;

  const base = isUpper ? 65 : 97;
  return String.fromCharCode(((char.charCodeAt(0) - base + key) % 26) + base);
}

function cesarDecrypt(text, key = null) {
  if (key !== null && !isNaN(key)) {
    return cesarEncrypt(text, 26 - (key % 26)); // invertir clave
  } else {
    let attempts = "";
    for (let k = 1; k < 26; k++) {
      attempts += `Clave ${k}: ${cesarEncrypt(text, 26 - k)}\n`;
    }
    return attempts;
  }
}

// === CIFRADO VIGÉNÈRE ===
function vigenereEncrypt(text, key) {
  let result = "";
  key = key.toLowerCase();
  let j = 0;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (/[a-zA-Z]/.test(char)) {
      const isUpper = char === char.toUpperCase();
      const base = isUpper ? 65 : 97;
      const k = key[j % key.length].charCodeAt(0) - 97;
      const c = String.fromCharCode(
        ((char.charCodeAt(0) - base + k) % 26) + base
      );
      result += c;
      j++;
    } else {
      result += char;
    }
  }
  return result;
}

function vigenereDecrypt(text, key) {
  let result = "";
  key = key.toLowerCase();
  let j = 0;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (/[a-zA-Z]/.test(char)) {
      const isUpper = char === char.toUpperCase();
      const base = isUpper ? 65 : 97;
      const k = key[j % key.length].charCodeAt(0) - 97;
      const c = String.fromCharCode(
        ((char.charCodeAt(0) - base - k + 26) % 26) + base
      );
      result += c;
      j++;
    } else {
      result += char;
    }
  }
  return result;
}
