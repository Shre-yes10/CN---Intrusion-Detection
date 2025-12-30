import pandas as pd
import numpy as np
import random

def generate_synthetic_data(num_samples=5000):
    data = []
    
    # Define protocols
    protocols = ['TCP', 'UDP', 'ICMP']
    
    for _ in range(num_samples):
        is_attack = random.random() < 0.3  # 30% attack data
        
        if not is_attack:
            # Normal Traffic Patterns
            # TCP/UDP mostly, normal sized packets, normal TTL
            protocol = random.choices(protocols, weights=[0.8, 0.15, 0.05])[0]
            packet_size = int(np.random.normal(500, 150)) # Mean 500, SD 150
            ttl = int(np.random.normal(64, 5))
            flow_duration = int(np.random.normal(1000, 200)) # ms
            packet_rate = int(np.random.normal(50, 20)) # packets/sec
            byte_rate = packet_rate * packet_size
            
            # Corrections
            packet_size = max(40, min(1500, packet_size))
            ttl = max(1, min(255, ttl))
            packet_rate = max(0, packet_rate)
            
            label = 0 # Normal
            
        else:
            # Attack Traffic Patterns (MitM / Spoofing / DoS characteristics)
            attack_type = random.choice(['mitm', 'flood'])
            
            if attack_type == 'mitm':
                # MitM often involves ARP spoofing (not directly visible here but effects are)
                # Strange TTLs, unusual delays
                protocol = random.choices(protocols, weights=[0.5, 0.4, 0.1])[0]
                packet_size = int(np.random.normal(800, 300))
                ttl = int(np.random.choice([1, 128, 255]) + np.random.normal(0, 2)) # Odd TTLs
                flow_duration = int(np.random.normal(2000, 1000)) # Longer duration due to interception
                packet_rate = int(np.random.normal(100, 50))
                byte_rate = packet_rate * packet_size
            else:
                # Flood / Noise
                protocol = 'ICMP'
                packet_size = int(np.random.normal(100, 50)) # Small packets
                ttl = int(np.random.normal(128, 10))
                flow_duration = int(np.random.normal(50, 20)) # Short bursts
                packet_rate = int(np.random.normal(1000, 300)) # High rate
                byte_rate = packet_rate * packet_size

            # Corrections
            packet_size = max(40, min(1500, packet_size))
            ttl = max(1, min(255, ttl))
            packet_rate = max(0, packet_rate)
            
            label = 1 # Attack
            
        data.append({
            'packetSize': packet_size,
            'ttl': ttl,
            'protocol': protocol,
            'flowDuration': flow_duration,
            'packetRate': packet_rate,
            'byteRate': byte_rate,
            'label': label
        })
        
    df = pd.DataFrame(data)
    print(f"Generated {len(df)} samples.")
    print(df['label'].value_counts())
    return df

if __name__ == "__main__":
    df = generate_synthetic_data()
    df.to_csv("dataset.csv", index=False)
    print("Dataset saved to dataset.csv")
