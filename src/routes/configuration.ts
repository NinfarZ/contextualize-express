import { Router } from 'express';
import { fields } from '../config.ts';

export const configurationRouter = Router();

const page = `<!doctype html>
<html lang="pt"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Configuração — Contextualize</title>
<style>body{font-family:system-ui,sans-serif;max-width:680px;margin:36px auto;padding:0 18px;color:#222}h1{font-size:1.55rem}p{color:#555;line-height:1.5}label{display:block;font-weight:600;margin:20px 0 6px}input,select{font:inherit;width:100%;box-sizing:border-box;border:1px solid #aaa;border-radius:6px;padding:10px}</style></head>
<body><h1>Contextualize — Configuração da atividade</h1>
<p>Defina as opções. A Inven!RA recolherá os valores dos campos quando decidir guardar a atividade.</p>
<label for="targetLanguage">Língua de aprendizagem</label>
<input id="targetLanguage" name="targetLanguage" value="en" autocomplete="off">
<label for="textSource">Origem do texto</label>
<select id="textSource" name="textSource"><option value="teacher">Texto indicado pelo professor</option><option value="student">Texto importado pelo aluno</option></select>
<label for="textId">Identificador do texto do professor (se aplicável)</label>
<input id="textId" name="textId" value="texto-exemplo-1" autocomplete="off">
<label for="allowTranslation">Permitir consulta de traduções</label>
<select id="allowTranslation" name="allowTranslation"><option value="true">Sim</option><option value="false">Não</option></select>
</body></html>`;

configurationRouter.get('/config', (_req, res) => res.type('html').send(page));

configurationRouter.get('/json-params', (_req, res) => res.json(fields));
