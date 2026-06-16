const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

// Render에서 설정할 환경변수(MONGODB_URI)를 통해 DB에 접속
const MONGODB_URI = process.env.MONGODB_URI;

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB 연결 성공!'))
  .catch(err => console.error('❌ MongoDB 연결 실패:', err));

const recordSchema = new mongoose.Schema({
    name: String,
    category: String,
    date: String,
    score: Number,
    total: Number,
    wrong: Array
});

const Record = mongoose.model('Record', recordSchema);

app.get('/api/records', async (req, res) => {
    try {
        const records = await Record.find().sort({ _id: 1 });
        res.json(records);
    } catch (error) {
        res.status(500).json({ error: '기록을 불러오는데 실패했습니다.' });
    }
});

app.post('/api/records', async (req, res) => {
    try {
        const newRecord = new Record(req.body);
        await newRecord.save();
        res.status(201).json({ message: '기록 저장 성공' });
    } catch (error) {
        res.status(500).json({ error: '기록 저장 실패' });
    }
});

app.delete('/api/records', async (req, res) => {
    try {
        await Record.deleteMany({});
        res.json({ message: '모든 기록 삭제 완료' });
    } catch (error) {
        res.status(500).json({ error: '기록 삭제 실패' });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 서버 실행 중: 포트 ${PORT}`);
});