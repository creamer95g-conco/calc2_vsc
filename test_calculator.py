from calculator import evaluate_expression


def test_addition():
    assert evaluate_expression("2+3") == 5.0


def test_multiplication_and_division():
    assert evaluate_expression("10/2") == 5.0
    assert evaluate_expression("3*4") == 12.0


def test_power_and_parentheses():
    assert evaluate_expression("2^3") == 8.0
    assert evaluate_expression("(2+3)*4") == 20.0


def test_negative_number():
    assert evaluate_expression("-5+3") == -2.0
