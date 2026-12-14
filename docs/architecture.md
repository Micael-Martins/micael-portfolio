# Arquitetura do portfólio

Conteúdo recuperado de [instrucoesProjeto/arquitetura.md](../instrucoesProjeto/arquitetura.md) em 14 de dezembro de 2026.

Este documento registra as decisões de arquitetura acordadas para orientar a criação e a manutenção do portfólio.

## Organização da aplicação

O portfólio será uma única aplicação modular, mantida no mesmo repositório e publicada em conjunto. Cada módulo terá responsabilidades delimitadas, permitindo manter cada parte do projeto em seu devido lugar.

A publicação conjunta não impede a separação entre páginas, componentes compartilhados, conteúdo e lógica executada no servidor.

## Entrega das páginas

As páginas serão pré-geradas, com conteúdo pronto para ser entregue ao visitante. As interações serão executadas no navegador, e o formulário de contato terá processamento no servidor.

Essa forma de entrega permite páginas com layouts personalizados, animações e outras interações.

## Cases personalizados

Cada projeto terá uma página própria, com liberdade para definir sua composição visual, narrativa e componentes exclusivos. Os cases não precisarão seguir um modelo fixo de apresentação.

Os arquivos utilizados exclusivamente por um case ficarão agrupados, facilitando sua localização e manutenção.

## Elementos compartilhados

A identidade visual, os estilos globais e os componentes reutilizáveis ficarão separados dos elementos exclusivos de cada case.

Recursos utilizados pelo site inteiro serão compartilhados para manter a coerência visual e facilitar alterações que se apliquem ao conjunto do portfólio.

## Contato

A lógica de contato ficará isolada no servidor, responsável por validar as mensagens e encaminhá-las ao e-mail profissional do proprietário do portfólio.

A interface do formulário ficará separada da lógica de processamento e envio.

## Diretriz de manutenção

Ao adicionar ou alterar funcionalidades, manter junto o que pertence exclusivamente a um case e compartilhar o que atende ao site inteiro. Preservar a separação de responsabilidades, mantendo a aplicação publicada em conjunto.

A estrutura definitiva de pastas será definida posteriormente.
