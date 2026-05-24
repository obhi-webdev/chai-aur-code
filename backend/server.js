import express from 'express';

const app = express();
const PORT = process.env.PORT || 5000;
const jokes = [
  { "id": 1,
    "title": "A joke", 
    "content": "This is a joke" 
},
  { "id": 2, 
    "title": "Another joke", 
    "content": "This is another joke" 
},
  { "id": 3, 
    "title": "A third joke", 
    "content": "This is a third joke" 
},
  { "id": 4, "title": 
    "A fourth joke", 
    "content": "This is a fourth joke" 
},
  { "id": 5, 
    "title": "A fifth joke", 
    "content": "This is a fifth joke" 
}
]

app.get('/', (req, res) => {
    res.send('Hello from the backend!');
});

app.get('/jokes', (req, res) => {
    res.json(jokes);
});

app.listen(PORT, () => {
    console.log(`Server at http://localhost:${PORT}`);
});
