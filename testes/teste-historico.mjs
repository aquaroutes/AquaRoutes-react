// O QUE É: teste automático do historicoService.js, usando os dados demo de verdade.
// Rode na raiz do projeto React:  node testes/teste-historico.mjs
// Funciona com os dados em src/dados-demo OU em dados-demo (raiz).
import assert from 'node:assert';
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, cpSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

const raiz = resolve(process.argv[2] ?? '.');
const arquivoServico = join(raiz, 'src/Services/historicoService.js');
if (!existsSync(arquivoServico)) throw new Error(`Não achei ${arquivoServico}. Rode na raiz do projeto React.`);

// Copia o serviço e as pastas de dados para uma pasta temporária, mantendo as posições.
const tmp = mkdtempSync(join(tmpdir(), 'aqr-'));
for (const pasta of ['dados-demo', 'src/dados-demo']) {
  if (existsSync(join(raiz, pasta))) cpSync(join(raiz, pasta), join(tmp, pasta), { recursive: true });
}
// O Vite aceita importar .json direto; o Node puro precisa de "with { type: 'json' }".
const codigo = readFileSync(arquivoServico, 'utf8').replace(
  /(from\s+['"][^'"]+\.json['"])(\s*;?)/g,
  '$1 with { type: "json" }$2',
);
const alvo = join(tmp, 'src/Services/historicoService.js');
mkdirSync(dirname(alvo), { recursive: true });
writeFileSync(alvo, codigo);
writeFileSync(join(tmp, 'package.json'), '{"type":"module"}');

let s;
try {
  s = await import(pathToFileURL(alvo).href);
} catch (e) {
  console.error('Não consegui carregar o serviço. Confira se os imports de dados-demo apontam para uma pasta que existe.');
  console.error('Imports encontrados no seu historicoService.js:');
  console.error((codigo.match(/^import .*$/gm) ?? []).join('\n'));
  throw e;
}

const lista = await s.listarAmostras();
assert.strictEqual(lista.length, 25);
assert.ok(lista.every((a, i) => i === 0 || lista[i - 1].dataHora >= a.dataHora));
for (const a of lista) assert.ok(await s.buscarHistorico(a.codigoAmostra), a.codigoAmostra);
assert.strictEqual(await s.buscarHistorico('AQR-00000000-P00-000'), null);
assert.strictEqual(s.formatarDataHora('2026-12-02T11:00:00'), '02/12/2026 11:00');
console.log('OK: histórico passou (25 amostras, cada uma com histórico)');