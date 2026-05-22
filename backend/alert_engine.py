def get_attack_label(label: str) -> str:
    attack_map = {
        'Normal Traffic': 'Benign',
        'DDoS': 'DDoS Attack',
        'DoS': 'DoS Attack',
        'Port Scanning': 'Port Scan',
        'Brute Force': 'Brute Force',
        'Web Attacks': 'Web Attack',
        'Bots': 'Bot Activity',
    }
    return attack_map.get(label, label)

def classify_severity(attack_type: str, confidence: float) -> str:
    if attack_type in ['DDoS Attack', 'DoS Attack'] and confidence > 0.85:
        return 'HIGH'
    elif attack_type in ['Port Scan', 'Brute Force', 'Web Attack', 'Bot Activity']:
        return 'MEDIUM'
    else:
        return 'LOW'