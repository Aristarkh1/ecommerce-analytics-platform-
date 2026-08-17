-- Таблица-"труба", напрямую читающая из Kafka (не хранит данные сама)
CREATE TABLE IF NOT EXISTS analytics.kafka_events_queue (
    event_id String,
    event_type String,
    user_id UInt32,
    product String,
    price Float64,
    timestamp String,
    country String
) ENGINE = Kafka
SETTINGS
    kafka_broker_list = 'kafka:29092',
    kafka_topic_list = 'user_events',
    kafka_group_name = 'clickhouse_consumer_group',
    kafka_format = 'JSONEachRow';

-- Таблица, где реально хранятся события (постоянное хранилище)
CREATE TABLE IF NOT EXISTS analytics.user_events (
    event_id String,
    event_type String,
    user_id UInt32,
    product String,
    price Float64,
    event_time DateTime,
    country String,
    inserted_at DateTime DEFAULT now()
) ENGINE = MergeTree()
ORDER BY (event_time, event_type);

-- Materialized View: автоматически перекладывает данные из очереди в постоянную таблицу
CREATE MATERIALIZED VIEW IF NOT EXISTS analytics.mv_events_to_storage
TO analytics.user_events
AS SELECT
    event_id,
    event_type,
    user_id,
    product,
    price,
    parseDateTimeBestEffort(timestamp) AS event_time,
    country
FROM analytics.kafka_events_queue;

-- Таблица для батч-данных из Airflow (заказы из "легаси" Postgres)
CREATE TABLE IF NOT EXISTS analytics.orders_batch (
    order_id UInt32,
    user_id UInt32,
    product String,
    amount Float64,
    order_date Date,
    loaded_at DateTime DEFAULT now()
) ENGINE = MergeTree()
ORDER BY (order_date, order_id);

-- Materialized View: агрегация продаж по продукту за час (реальное время)
CREATE TABLE IF NOT EXISTS analytics.hourly_sales_agg (
    hour DateTime,
    product String,
    total_purchases UInt64,
    total_revenue Float64
) ENGINE = SummingMergeTree()
ORDER BY (hour, product);

CREATE MATERIALIZED VIEW IF NOT EXISTS analytics.mv_hourly_sales
TO analytics.hourly_sales_agg
AS SELECT
    toStartOfHour(event_time) AS hour,
    product,
    count() AS total_purchases,
    sum(price) AS total_revenue
FROM analytics.user_events
WHERE event_type = 'purchase'
GROUP BY hour, product;