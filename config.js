// No GitHub Pages o link do APK se monta sozinho: ele aponta para o arquivo "ninhalto.apk" da versão mais nova em Releases.
// Para usar outro lugar, escreva o endereço completo em "apk". Aberto no computador e sem endereço, o botão mostra "Download em breve".
window.NINHALTO = {
  apk: "",
  versao: "1.20.1",
  tamanho: "724 MB",
  sha256: "c8fc69a394df3cbd8c0e3289f5d92bf93d6b259de54f06191579850fb69ebcba",
  contato: ""
};
{
  const m = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i), repo = location.pathname.split("/")[1];
  if (m && repo && !repo.includes(".")) {
    const base = "https://github.com/" + m[1] + "/" + repo;
    NINHALTO.apk = NINHALTO.apk || base + "/releases/latest/download/ninhalto.apk";
    NINHALTO.contato = NINHALTO.contato || base + "/issues";
  }
}
