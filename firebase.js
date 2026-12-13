import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut, sendPasswordResetEmail, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {
  getFirestore, doc, setDoc, getDoc, serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const status = document.getElementById("authStatus");
const emailEl = document.getElementById("authEmail");
const passwordEl = document.getElementById("authPassword");
const registerBtn = document.getElementById("registerAccount");
const loginBtn = document.getElementById("loginAccount");
const resetBtn = document.getElementById("resetPassword");
const logoutBtn = document.getElementById("logoutAccount");
let auth = null;
let db = null;
let activeUser = null;

function say(message, error = false) {
  if (!status) return;
  status.textContent = message;
  status.style.borderLeftColor = error ? "#e5a18b" : "var(--g)";
}
function credentials() {
  const email = emailEl.value.trim();
  const password = passwordEl.value;
  if (!email || !password) throw new Error("Informe e-mail e senha.");
  if (password.length < 6) throw new Error("A senha precisa ter pelo menos 6 caracteres.");
  return { email, password };
}
function friendlyError(error) {
  const messages = {
    "auth/email-already-in-use": "Este e-mail já possui cadastro.",
    "auth/invalid-email": "O e-mail informado não é válido.",
    "auth/weak-password": "A senha é fraca. Use pelo menos 6 caracteres.",
    "auth/invalid-credential": "E-mail ou senha incorretos.",
    "auth/user-not-found": "Não existe conta para este e-mail.",
    "auth/wrong-password": "Senha incorreta.",
    "auth/too-many-requests": "Muitas tentativas. Aguarde e tente novamente.",
    "auth/network-request-failed": "Falha de conexão. Verifique sua internet.",
    "permission-denied": "O Firestore recusou o acesso. Confira se publicou as regras de segurança."
  };
  return messages[error.code] || error.message || "Não foi possível concluir a operação.";
}
const configured = firebaseConfig.apiKey &&
  !firebaseConfig.apiKey.startsWith("COLE_") &&
  firebaseConfig.messagingSenderId &&
  !firebaseConfig.messagingSenderId.startsWith("COLE_") &&
  firebaseConfig.appId &&
  !firebaseConfig.appId.startsWith("COLE_");

if (!configured) {
  say("Falta registrar o app Web no Firebase e preencher firebase-config.js. O jogo continua funcionando com salvamento local.", true);
  [registerBtn, loginBtn, resetBtn].forEach(b => b.disabled = true);
} else {
  const app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);

  registerBtn.addEventListener("click", async () => {
    try {
      const { email, password } = credentials();
      await createUserWithEmailAndPassword(auth, email, password);
      say("Conta criada! Você já está conectado.");
    } catch (e) { say(friendlyError(e), true); }
  });
  loginBtn.addEventListener("click", async () => {
    try {
      const { email, password } = credentials();
      await signInWithEmailAndPassword(auth, email, password);
      say("Login realizado com sucesso.");
    } catch (e) { say(friendlyError(e), true); }
  });
  resetBtn.addEventListener("click", async () => {
    try {
      const email = emailEl.value.trim();
      if (!email) throw new Error("Informe seu e-mail para receber o link de recuperação.");
      await sendPasswordResetEmail(auth, email);
      say("Enviamos um link de recuperação para seu e-mail, se ele estiver cadastrado.");
    } catch (e) { say(friendlyError(e), true); }
  });
  logoutBtn.addEventListener("click", async () => {
    try { await signOut(auth); say("Você saiu da sua conta."); }
    catch (e) { say(friendlyError(e), true); }
  });
  onAuthStateChanged(auth, user => {
    activeUser = user;
    const resumeButton = document.getElementById("resume");
    if (resumeButton) resumeButton.classList.toggle("hidden", !user && !localStorage.getItem("warSave"));
    logoutBtn.classList.toggle("hidden", !user);
    registerBtn.classList.toggle("hidden", !!user);
    loginBtn.classList.toggle("hidden", !!user);
    resetBtn.classList.toggle("hidden", !!user);
    say(user ? "Conectado como " + user.email + ". Suas campanhas podem ser salvas na nuvem." : "Entre ou crie uma conta para ativar o salvamento na nuvem.");
    window.dispatchEvent(new CustomEvent("war-auth-changed", { detail: { email: user?.email || null } }));
  });
}

window.WarFirebase = {
  currentUser: () => activeUser,
  saveGame: async game => {
    if (!activeUser || !db) throw new Error("Entre na sua conta antes de salvar na nuvem.");
    const safeGame = JSON.parse(JSON.stringify(game));
    await setDoc(doc(db, "users", activeUser.uid, "games", "current"), {
      game: safeGame,
      updatedAt: serverTimestamp(),
      schemaVersion: 1
    });
  },
  loadGame: async () => {
    if (!activeUser || !db) return null;
    const snap = await getDoc(doc(db, "users", activeUser.uid, "games", "current"));
    return snap.exists() ? snap.data().game : null;
  }
};
