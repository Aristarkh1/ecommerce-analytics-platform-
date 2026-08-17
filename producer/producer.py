import json
import time
import random
from datetime import datetime
from kafka import KafkaProducer
from faker import Faker

fake = Faker()

producer = KafkaProducer(
    bootstrap_servers='localhost:9092',
    value_serializer=lambda v: json.dumps(v).encode('utf-8')
)

EVENT_TYPES = ["page_view", "add_to_cart", "purchase", "click"]
PRODUCTS = ["laptop", "phone", "headphones", "keyboard", "monitor", "mouse"]

def generate_event():
    event_type = random.choice(EVENT_TYPES)
    event = {
        "event_id": fake.uuid4(),
        "event_type": event_type,
        "user_id": random.randint(1, 500),
        "product": random.choice(PRODUCTS),
        "price": round(random.uniform(10, 1500), 2),
        "timestamp": datetime.utcnow().isoformat(),
        "country": fake.country_code(),
    }
    return event

def run_producer():
    print("Producer запущен, шлём события в топик 'user_events'...")
    while True:
        event = generate_event()
        producer.send('user_events', value=event)
        print(f"Отправлено: {event['event_type']} | {event['product']} | user={event['user_id']}")
        time.sleep(random.uniform(0.2, 1.0))

if __name__ == "__main__":
    run_producer()