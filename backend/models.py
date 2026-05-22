from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class NetworkFlow(BaseModel):
    from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class NetworkFlow(BaseModel):
    Destination_Port: float = 0
    Flow_Duration: float = 0
    Total_Fwd_Packets: float = 0
    Total_Backward_Packets: float = 0
    Total_Length_of_Fwd_Packets: float = 0
    Total_Length_of_Bwd_Packets: float = 0
    Fwd_Packet_Length_Max: float = 0
    Fwd_Packet_Length_Min: float = 0
    Fwd_Packet_Length_Mean: float = 0
    Fwd_Packet_Length_Std: float = 0
    Bwd_Packet_Length_Max: float = 0
    Bwd_Packet_Length_Min: float = 0
    Bwd_Packet_Length_Mean: float = 0
    Bwd_Packet_Length_Std: float = 0
    Flow_Bytes_per_s: float = 0
    Flow_Packets_per_s: float = 0
    Flow_IAT_Mean: float = 0
    Flow_IAT_Std: float = 0
    Flow_IAT_Max: float = 0
    Flow_IAT_Min: float = 0
    Fwd_IAT_Total: float = 0
    Fwd_IAT_Mean: float = 0
    Fwd_IAT_Std: float = 0
    Fwd_IAT_Max: float = 0
    Fwd_IAT_Min: float = 0
    Bwd_IAT_Total: float = 0
    Bwd_IAT_Mean: float = 0
    Bwd_IAT_Std: float = 0
    Bwd_IAT_Max: float = 0
    Bwd_IAT_Min: float = 0
    Fwd_PSH_Flags: float = 0
    Bwd_PSH_Flags: float = 0
    Fwd_URG_Flags: float = 0
    Bwd_URG_Flags: float = 0
    Fwd_Header_Length: float = 0
    Bwd_Header_Length: float = 0
    Fwd_Packets_per_s: float = 0
    Bwd_Packets_per_s: float = 0
    Min_Packet_Length: float = 0
    Max_Packet_Length: float = 0
    Packet_Length_Mean: float = 0
    Packet_Length_Std: float = 0
    Packet_Length_Variance: float = 0
    FIN_Flag_Count: float = 0
    SYN_Flag_Count: float = 0
    RST_Flag_Count: float = 0
    PSH_Flag_Count: float = 0
    ACK_Flag_Count: float = 0
    URG_Flag_Count: float = 0
    CWE_Flag_Count: float = 0
    ECE_Flag_Count: float = 0
    Down_Up_Ratio: float = 0
    Average_Packet_Size: float = 0
    Avg_Fwd_Segment_Size: float = 0
    Avg_Bwd_Segment_Size: float = 0
    Fwd_Header_Length_1: float = 0  # duplicate col in CICIDS
    Fwd_Avg_Bytes_Bulk: float = 0
    Fwd_Avg_Packets_Bulk: float = 0
    Fwd_Avg_Bulk_Rate: float = 0
    Bwd_Avg_Bytes_Bulk: float = 0
    Bwd_Avg_Packets_Bulk: float = 0
    Bwd_Avg_Bulk_Rate: float = 0
    Subflow_Fwd_Packets: float = 0
    Subflow_Fwd_Bytes: float = 0
    Subflow_Bwd_Packets: float = 0
    Subflow_Bwd_Bytes: float = 0
    Init_Win_bytes_forward: float = 0
    Init_Win_bytes_backward: float = 0
    act_data_pkt_fwd: float = 0
    min_seg_size_forward: float = 0
    Active_Mean: float = 0
    Active_Std: float = 0
    Active_Max: float = 0
    Active_Min: float = 0
    Idle_Mean: float = 0
    Idle_Std: float = 0
    Idle_Max: float = 0
    Idle_Min: float = 0
    # Add all 78 features from your CSV here
    # For brevity showing key ones — expand to all columns

class AlertCreate(BaseModel):
    source_ip: str
    destination_port: int
    attack_type: str
    severity: str
    confidence: float
    flow_data: dict
    timestamp: Optional[datetime] = None