function checar() {
    let senha = document.getElementById("campoSenha").value;
    let texto = "";
    if (senha.length < 8){
        texto = "Fraca: Menos de 8 Caracteres";
    } else {
        texto = "Ok: 8 ou mais";
    }
    document.getElementById("resultado").textContent = texto;
}