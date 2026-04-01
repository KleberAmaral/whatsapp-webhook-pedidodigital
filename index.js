const express = require('express');
const app = express();
app.use(express.json());

const VERIFY_TOKEN = '249738bf24a79c19cf40ac45cfb1e172e9733f9be454c32e8180564dbcc711fb';

app.get('/webhook', (req, res) => {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];
    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
          res.status(200).send(challenge);
    } else {
          res.sendStatus(403);
    }
});

app.post('/webhook', (req, res) => {
    const body = req.body;
    if (body.object === 'whatsapp_business_account') {
          res.sendStatus(200);
    } else {
          res.sendStatus(404);
    }
});

app.get('/', (req, res) => res.send('Webhook PedidoDigital OK!'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Porta: ' + PORT));
