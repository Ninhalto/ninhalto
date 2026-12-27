// No GitHub Pages o link do APK se monta sozinho: ele aponta para o arquivo "ninhalto.apk" da versão mais nova em Releases.
// Para usar outro lugar, escreva o endereço completo em "apk". Aberto no computador e sem endereço, o botão mostra "Download em breve".
window.NINHALTO = {
  apk: "",
  versao: "1.22.0",
  tamanho: "724 MB",
  iosTamanho: "Cerca de 45 MB. O resto vem aos poucos",
  sha256: "51d8f62e20c5fd50c28aca8436173f92852da5e3934e044f7497b1a14310fcd2",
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
