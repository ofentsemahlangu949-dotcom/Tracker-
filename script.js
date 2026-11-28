
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #080d18;
  color: white;
  min-height: 100vh;
}

header {
  background: #111b2e;
  padding: 25px 15px;
  text-align: center;
  border-bottom: 1px solid #263653;
}

header h1 {
  color: #38bdf8;
  font-size: 28px;
  margin-bottom: 8px;
}

header p {
  color: #94a3b8;
}

main {
  max-width: 800px;
  margin: 30px auto;
  padding: 15px;
}

.card {
  background: #111b2e;
  border: 1px solid #263653;
  border-radius: 15px;
  padding: 22px;
  margin-bottom: 20px;
}

.card h2 {
  color: #38bdf8;
  margin-bottom: 18px;
}

#status {
  color: #f87171;
  margin-bottom: 20px;
}

button {
  padding: 13px 18px;
  border: none;
  border-radius: 8px;
  margin: 5px 3px;
  cursor: pointer;
  font-size: 15px;
  font-weight: bold;
}

#startBtn {
  background: #0ea5e9;
  color: white;
}

#stopBtn {
  background: #dc2626;
  color: white;
}

.details {
  margin-top: 25px;
  line-height: 2.2;
  color: #cbd5e1;
  overflow-wrap: anywhere;
}

.details span {
  color: #38bdf8;
}

#map {
  height: 350px;
  width: 100%;
  background: #1e293b;
  border-radius: 12px;
  overflow: hidden;
  z-index: 1;
}

.map-info {
  margin-top: 15px;
  color: #94a3b8;
  font-size: 13px;
}

footer {
  text-align: center;
  padding: 20px;
  color: #64748b;
}
