// No GitHub Pages o link do APK se monta sozinho: ele aponta para o arquivo "ninhalto.apk" da versão mais nova em Releases.
// Para usar outro lugar, escreva o endereço completo em "apk". Aberto no computador e sem endereço, o botão mostra "Download em breve".
window.NINHALTO = {
  apk: "",
  versao: "1.21.1",
  tamanho: "724 MB",
  sha256: "581feb043138aee0bdc7187cadc96af520a190a3bd7a95eb251d3fae9e7be702",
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
