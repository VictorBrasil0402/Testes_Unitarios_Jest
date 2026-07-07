
# Projetos de Testes Unitários com Jest

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white&style=flat-square)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black&style=flat-square)
![Jest](https://img.shields.io/badge/Jest-C21325?logo=jest&logoColor=white&style=flat-square)

Este repositório reúne projetos desenvolvidos para estudo e prática de testes unitários em JavaScript utilizando o framework Jest. Os exemplos abrangem operações matemáticas, manipulação de arrays, Programação Orientada a Objetos (POO), cálculos geométricos e validação de dados cadastrais com Expressões Regulares (Regex).

## 🛠 Tecnologias Utilizadas

- Node.js
- JavaScript
- Jest

## 📂 Estrutura dos Projetos

| Projeto | Descrição |
|----------|------------|
| `AreaFiguras` | Validação de cálculos de áreas de figuras geométricas|
| `CalcularSalario` | Validação de métodos de classes para cálculo salarial|
| `Operacoes` | Validação de operações matemáticas básicas|
| `TabuadaArray` | Geração de tabuada com manipulação de arrays|
| `ValidacoesCadastro` | Validação e formatação de dados cadastrais utilizando Expressões Regulares (Regex)|

## 🧪 Abordagem de Testes

Os testes foram criados considerando:

- ✔️ Cenários válidos
- ✔️ Valores limite
- ✔️ Cenários inválidos
- ✔️ Testes de exceções
- ✔️ Validação e formatação de dados utilizando Expressões Regulares (Regex)

## 🚀 Instalação e Execução

✅ Requisitos: Node.js e VS Code Instalados

## 1️⃣ Criar a Estrutura
```

Jest
├── .gitignore
├── README.md
│
├── AreaFiguras
│   ├── src
│   └── __tests__
│
├── CalcularSalario
│   ├── src
│   └── __tests__
│
├── Operacoes
│   ├── src
│   └── __tests__
│
├── TabuadaArray
│   ├── src
│   └── __tests__
│
└── ValidacoesCadastro
    ├── src
    └── __tests__
```

## 2️⃣ Entrar Na Pasta do Projeto
```

cd AreaFiguras
```

## 3️⃣ Inicializar o Projeto
```

npm init -y
```

## 4️⃣ Instalar o Jest
```

npm i -D jest
```

## 5️⃣ Configurar o Script de Teste
```

package.json

"scripts": {
  "test": "jest"
}
```

## 6️⃣ Criar Código e Testes
```

Código → src/

Testes → __tests__/
```

## 7️⃣ Executar Testes
```

npx jest
```

## 📌 Repetir passos 2️⃣ → 7️⃣ para os demais projetos