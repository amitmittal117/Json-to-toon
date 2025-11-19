import json
from toon import encode, decode


def json_to_toon(data):
    """
    Convert a Python dict/list to TOON string.
    """
    try:
        return encode(data)
    except Exception as e:
        raise ValueError(f"Error converting JSON → TOON: {str(e)}")


def toon_to_json(toon_str: str):
    """
    Convert TOON → JSON string.
    """
    toon_str = toon_str.strip()

    # 1. If user accidentally sends JSON, just pretty-format it
    try:
        data = json.loads(toon_str)
        return json.dumps(data, indent=2)
    except json.JSONDecodeError:
        pass

    # 2. Convert real TOON into JSON
    try:
        data = decode(toon_str)
        return json.dumps(data, indent=2)
    except Exception as e:
        raise ValueError(f"Invalid TOON format: {str(e)}")
