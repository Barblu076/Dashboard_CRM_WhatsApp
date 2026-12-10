# Dashboard_CRM_WhatsApp

Relatório WhatsApp — versão web
Arquivos
index.html: estrutura da página.
index.css: estilos, incluindo os que antes estavam inline.
index.js: lógica e dados fictícios da demonstração.

Como executar
Abra index.html em um navegador. Para evitar restrições locais do navegador,
também é possível iniciar um servidor estático na pasta do projeto, por exemplo:

python -m http.server 8000
Depois acesse http://localhost:8000.

Dependências externas
O HTML mantém as bibliotecas Chart.js, chartjs-plugin-datalabels e a fonte
Plus Jakarta Sans via CDN/Google Fonts, como no original. É necessária conexão
com a internet para carregá-las.

Observação importante sobre a conversão
O HTML enviado já continha um motor de simulação em JavaScript que substitui
google.script.run. Por isso, a versão web utiliza esse motor e os dados
fictícios locais. As funções de servidor do arquivo .gs (PropertiesService,
HtmlService e persistência no Script Properties) não são executáveis diretamente
no navegador e não foram mantidas como chamadas de backend. Para salvar dados
permanentemente, será necessário integrar uma API ou banco de dados.

Privacidade/demonstração: os nomes da empresa e das marcas foram substituídos por nomes fictícios: Grupo Aurora, Aurora Essências, Lumera, Vitta Beauty e Ponto Rosa.




