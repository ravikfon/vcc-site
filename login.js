
import {
    signInWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import { auth } from "./firebase.js";

const ADMIN_UID = "6k7vqzGsYSahDX63FMAH7CV2dNe2";

window.entrar = async function () {

    const usuario = document.getElementById("usuario").value.trim();
    const senha = document.getElementById("senha").value;
    const msg = document.getElementById("msg");
    const botao = document.getElementById("btnEntrar");

    if (!usuario || !senha) {
        msg.textContent = "Preencha o e-mail e a senha.";
        return;
    }

    botao.disabled = true;
    msg.textContent = "Verificando acesso...";

    try {

        const resultado = await signInWithEmailAndPassword(
            auth,
            usuario,
            senha
        );

        if (resultado.user.uid !== ADMIN_UID) {
            await signOut(auth);
            msg.textContent = "Acesso permitido somente ao administrador.";
            return;
        }

        window.location.href = "painel.html";

    } catch (erro) {

        console.error("Erro no login:", erro);
        msg.textContent = "Não foi possível entrar. Confira seus dados.";

    } finally {

        botao.disabled = false;

    }
};
