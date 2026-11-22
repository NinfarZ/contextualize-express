# Contextualize

Activity Provider para a Inven!RA, desenvolvido com Express e TypeScript. Nesta fase, os analytics são fictícios e o serviço de execução da atividade ainda não está implementado.

## Executar

É necessário Node.js 22.6 ou superior.

```bash
npm install
npm start
```

O servidor fica disponível em `http://localhost:3000`.

## Verificar tipos

```bash
npx tsc --noEmit
```

## Serviços

| Ficheiro de registo | Método | Caminho |
|---|---|---|
| `config_url` | GET | `/config` |
| `json_params_url` | GET | `/json-params` |
| `user_url` | GET | `/deploy?activityID=abc123` |
| `analytics_list_url` | GET | `/analytics-list` |
| `analytics_url` | POST | `/analytics` |

O POST de analytics recebe JSON com `activityID`. A instância deve ser criada primeiro através de `/deploy`.

## Publicação

Defina `PUBLIC_BASE_URL` com o endereço público do servidor. Opcionalmente, `STORE_FILE` indica o ficheiro usado para guardar as instâncias; por defeito é `data/instances.json`.

O armazenamento em ficheiro é apenas para demonstração e pode perder-se em alojamentos com disco temporário, como o Render gratuito. Não use dados reais sem autenticação e armazenamento adequados.

Os formatos de `allowTranslation` e dos valores de analytics devem ser confirmados com a equipa docente ou na integração com a Inven!RA.
