import express from 'express';

const app = express();
const PORT = 10000;
//  متغير يمثل حالة المريض
let patientStatus = "✅ المريض مستقر";
// الصفحة الرئيسية
app.get('/', (req, res) => {
  res.send('✅ السيرفر اشتغل تمام!');
});
// صفحة حالة المريض
app.get('/status', (req, res) => {
    res.json({ status: patientStatus });
  });
app.listen(PORT, () => {
  console.log(`🚀 السيرفر يشتغل على http://localhost:${PORT}`);
});
