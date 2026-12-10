import { auth } from "./firebase.js";
import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

export const ADMIN_UID = "6k7vqzGsYSahDX63FMAH7CV2dNe2";

// Mostra a página e executa o callback somente para o administrador.
// Qualquer outra sessão é encerrada e volta para a tela de login.
export function protegerAdmin(aoAutorizar) {
    document.body.style.visibility = "hidden";

    return onAuthStateChanged(auth, async usuario => {
        if (!usuario || usuario.uid !== ADMIN_UID) {
            if (usuario) {
                try { await signOut(auth); } catch (erro) { console.error(erro); }
            }
            window.location.replace("admin.html");
            return;
        }

        document.body.style.visibility = "visible";
        if (aoAutorizar) aoAutorizar(usuario);
    });
}
