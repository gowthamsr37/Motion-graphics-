# Caption: Which time series model? (ML Interview Series, cheat sheet)

**Caption**

❤️ Most loved interview question: "Which time series model would you use?"
Forecast the future without fooling yourself 👇

〰️ Moving average → the baseline every model must beat
📈 ARIMA → trend, no seasons · explainable, small data
📅 SARIMA → trend + seasons (Diwali spikes)
🎉 Prophet → business data with holidays (Big Billion Days)
🧠 LSTM → huge data, complex patterns · simple models often win on small data

✅ Interview answer: "Start with a baseline, then ARIMA / SARIMA or Prophet with holidays, and always split by time, never randomly."

💾 Save this cheat sheet, and share it with a friend preparing for interviews!
Follow @curious_datascientist for more interview questions.

**Poll:** You randomly shuffle time series data into train and test. What goes wrong? A) Nothing B) Future leaks into training C) Too slow D) Too few rows

**Pinned comment:** Prophet, ARIMA or XGBoost with lag features: what do you use? 👇

#timeseries #forecasting #machinelearning #datascience #arima #mlinterview #datascienceinterview #curious_datascientist
