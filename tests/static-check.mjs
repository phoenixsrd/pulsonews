// Teste estático: lê arquivos como texto e só faz parse do JS (vm.Script compila, não executa).
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';
let failures = 0;
const check = (name, ok) => { console.log((ok ? 'ok' : 'FALHOU') + ' - ' + name); if (!ok) failures++; };
const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
function parseScripts(html, label) {
  const blocks = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]);
  blocks.forEach((code, i) => { try { new vm.Script(code); check(label + ' script ' + i + ' parse', true); } catch (e) { check(label + ' script ' + i + ' parse: ' + e.message, false); } });
}
function parseJsFile(path) { try { new vm.Script(read(path)); check(path + ' parse', true); } catch (e) { check(path + ' parse: ' + e.message, false); } }

const html = read('index.html');
parseScripts(html, 'index.html');
check('sem innerHTML (dados de feed nunca viram HTML)', !html.includes('innerHTML'));
check('sem handlers inline onclick=', !/\sonclick\s*=/.test(html));
check('safeUrl só aceita http/https', html.includes("url.protocol === 'http:'") && html.includes("url.protocol === 'https:'"));
check('renderização via textContent/createElement', html.includes('textContent') && html.includes('createElement'));
check('stripHtml via DOMParser inerte', html.includes('DOMParser'));
check('timeout por feed (AbortController)', html.includes('AbortController'));
check('CSP presente', html.includes('Content-Security-Policy'));
check('sem api_key vazio', !html.includes('api_key='));
check('data inválida tratada', html.includes('Number.isNaN(d.getTime())'));

if (failures) { console.error(failures + ' falha(s)'); process.exit(1); }
console.log('Todos os testes estáticos passaram.');
