# E-commerce Real-Time Analytics Platform

Полноценная платформа аналитики интернет-магазина: real-time стриминг событий через Kafka + ClickHouse, батч-ETL через Airflow из Postgres, живой веб-дашборд на JavaScript.

## Стек
-pache/airflo— producer событий, Airflow DAG-логика
- Kafka — шина real-time событий
- ClickHouse — аналитическое хранилище (Kafka Engine + Materialized Views)
- PostgreSQL — легаси база заказов (источник для батч-пайплайна)
- Apache Airflow — оркестрация батч-ETL
- Node.js / Express — REST API
- JavaScript / Chart.js — фронтенд-дашборд
- Docker / docker-compose — весь стек одной командой

## Архитектура
Python Producer → Kafka → ClickHouse (Kafka Engine + MV) → Node.js API → JS Dashboard PostgreSQL → Airflow DAG (daily) → ClickHouse → Node.js API → JS Dashboard

## Запуск
1. Поднять весь стек:
```bash
docker-compose up -d
Подождать 2-3 минуты, пока всё поднимется (Kafka + Airflow стартуют не мгновенно).
Установить Python-зависимости для producer:
cd producer
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
Запустить producer (в отдельном терминале, оставить работать):
python producer.py
Установить и собрать backend (если не через Docker):
cd backend
npm install
npm start

Открыть дашборд:
frontend/index.html — открыть в браузере напрямую
Airflow UI:
http://localhost:8080
логин: admin / пароль: admin
Включить DAG batch_orders_pipeline, запустить вручную.
Проверить данные в ClickHouse:
docker exec -it ch_server clickhouse-client --user default --password ch_secret_2026 --database analytics
SELECT * FROM user_events ORDER BY event_time DESC LIMIT 10;
SELECT * FROM hourly_sales_agg LIMIT 10;

Структура проекта
producer/ — генератор событий, шлёт в Kafka
clickhouse/ — SQL-схемы (Kafka Engine, Materialized Views)
postgres/ — легаси база заказов + тестовые данные
airflow/dags/ — батч-пайплайн Postgres → ClickHouse
backend/ — Node.js REST API поверх ClickHouse
frontend/ — JS дашборд (Chart.js, живое обновление)
tests/ — юнит-тесты на producer

Тесты
pip install -r requirements-dev.txt
pytest tests/