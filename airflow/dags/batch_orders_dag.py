from airflow import DAG
from airflow.operators.python import PythonOperator
from datetime import datetime, timedelta
import psycopg2
import clickhouse_connect

default_args = {
    "owner": "airflow",
    "retries": 2,
    "retry_delay": timedelta(minutes=1),
}

def extract_from_postgres(**context):
    conn = psycopg2.connect(
        host="postgres_orders",
        database="orders_db",
        user="orders_user",
        password="orders_pass"
    )
    cur = conn.cursor()
    cur.execute("SELECT order_id, user_id, product, amount, order_date FROM orders;")
    rows = cur.fetchall()
    cur.close()
    conn.close()
    context["ti"].xcom_push(key="orders_data", value=rows)
    print(f"Извлечено {len(rows)} заказов из Postgres")

def load_to_clickhouse(**context):
    rows = context["ti"].xcom_pull(key="orders_data", task_ids="extract_orders")
    client = clickhouse_connect.get_client(
        host="clickhouse",
        port=8123,
        username="default",
        password="ch_secret_2026",
        database="analytics"
    )
    client.insert(
        "orders_batch",
        rows,
        column_names=["order_id", "user_id", "product", "amount", "order_date"]
    )
    print(f"Загружено {len(rows)} заказов в ClickHouse")

with DAG(
    dag_id="batch_orders_pipeline",
    default_args=default_args,
    description="Батч-выгрузка заказов из Postgres в ClickHouse",
    schedule_interval="@daily",
    start_date=datetime(2026, 8, 1),
    catchup=False,
    tags=["etl", "batch", "postgres"],
) as dag:

    extract_task = PythonOperator(
        task_id="extract_orders",
        python_callable=extract_from_postgres,
    )

    load_task = PythonOperator(
        task_id="load_orders",
        python_callable=load_to_clickhouse,
    )

    extract_task >> load_task