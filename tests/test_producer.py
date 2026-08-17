import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "producer"))

from producer import generate_event, EVENT_TYPES, PRODUCTS

def test_generate_event_structure():
    event = generate_event()
    assert "event_id" in event
    assert "event_type" in event
    assert "user_id" in event
    assert "product" in event
    assert "price" in event
    assert "timestamp" in event
    assert "country" in event

def test_event_type_is_valid():
    event = generate_event()
    assert event["event_type"] in EVENT_TYPES

def test_product_is_valid():
    event = generate_event()
    assert event["product"] in PRODUCTS

def test_price_is_positive():
    event = generate_event()
    assert event["price"] > 0

def test_user_id_in_range():
    event = generate_event()
    assert 1 <= event["user_id"] <= 500