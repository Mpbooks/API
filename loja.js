
const express = require('express');
const app = express();
app.use(express.json());

const produtos = [
  { id: 1, nome: 'The Legend of Zelda: Breath of the Wild', preco: 59.99 },
  { id: 2, nome: 'Super Mario Odyssey', preco: 49.99 },
  { id: 3, nome: 'God of War', preco: 39.99 }
];


app.get('/produtos', (req, res) => {
  const produtosOrdenados = produtos.sort((a, b) => a.preco - b.preco);
  res.json(produtosOrdenados);
});


app.get('/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const produto = produtos.find(p => p.id === id);
  if (produto) {
    res.json(produto);
  } else {
    res.status(404).json({ message: 'Produto não encontrado' });
  }
});

app.post('/produtos', (req, res) => {
  const { nome, preco } = req.body;
  const id = produtos.length + 1;
  const promocao = preco < 100;
  const novoProduto = { id, nome, preco, promocao };
  produtos.push(novoProduto);
  res.status(201).json(novoProduto);
});

app.delete('/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = produtos.findIndex(p => p.id === id);
  if (index !== -1) {
    produtos.splice(index, 1);
    res.json({ message: 'Produto deletado com sucesso' });
  } else {
    res.status(404).json({ message: 'Produto não encontrado' });
  }
});


app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});