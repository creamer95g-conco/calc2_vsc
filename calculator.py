import argparse
import ast


def evaluate_expression(expression: str) -> float:
    """입력된 수식 문자열을 해석해 계산 결과를 반환합니다."""
    if not expression or not expression.strip():
        raise ValueError("계산식을 입력하세요.")

    # '^'를 파이썬 거듭제곱 연산자 '**'로 바꿔서 처리합니다.
    cleaned = expression.strip().replace("^", "**")
    try:
        # 문자열 수식을 파이썬 AST로 변환해 안전하게 해석합니다.
        tree = ast.parse(cleaned, mode="eval")
    except SyntaxError as exc:
        raise ValueError(f"잘못된 식입니다: {expression}") from exc

    return _eval_node(tree.body)


def _eval_node(node):
    """AST 노드를 순회하며 연산을 재귀적으로 수행합니다."""
    if isinstance(node, ast.Constant) and isinstance(node.value, (int, float)):
        return float(node.value)

    if isinstance(node, ast.BinOp):
        # 이항 연산자인 경우 좌항과 우항을 재귀적으로 계산합니다.
        left = _eval_node(node.left)
        right = _eval_node(node.right)

        if isinstance(node.op, ast.Add):
            return left + right
        if isinstance(node.op, ast.Sub):
            return left - right
        if isinstance(node.op, ast.Mult):
            return left * right
        if isinstance(node.op, ast.Div):
            if right == 0:
                raise ZeroDivisionError("0으로 나눌 수 없습니다.")
            return left / right
        if isinstance(node.op, ast.Pow):
            return left ** right

    if isinstance(node, ast.UnaryOp):
        # 단항 연산자(예: 음수)도 재귀적으로 처리합니다.
        operand = _eval_node(node.operand)
        if isinstance(node.op, ast.UAdd):
            return +operand
        if isinstance(node.op, ast.USub):
            return -operand

    raise ValueError(f"지원하지 않는 식입니다: {ast.dump(node)}")


def main() -> None:
    """CLI에서 입력받은 식을 계산해 결과를 출력합니다."""
    parser = argparse.ArgumentParser(description="간단한 파이썬 계산기")
    parser.add_argument("expression", nargs="?", help="계산할 식을 입력하세요")
    parser.add_argument("--expression", dest="expression_option", help="계산할 식을 입력하세요")
    args = parser.parse_args()

    expr = args.expression or args.expression_option
    if not expr:
        expr = input("계산식 입력(예: 2+3*4): ").strip()

    try:
        result = evaluate_expression(expr)
        print(f"{expr} = {result}")
    except Exception as exc:
        print(f"오류: {exc}")
        raise SystemExit(1) from exc


if __name__ == "__main__":
    main()
