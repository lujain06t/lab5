from pathlib import Path
import pandas as pd
from evidently import Report
from evidently.presets import DataDriftPreset

ROOT = Path(__file__).resolve().parents[1]
reference = pd.read_csv(ROOT / "data/churn_v1.csv")
current = pd.read_csv(ROOT / "data/churn_v2.csv")

# IDs are identifiers, not useful drift features.
reference = reference.drop(columns=["customer_id"], errors="ignore")
current = current.drop(columns=["customer_id"], errors="ignore")

report = Report([DataDriftPreset()])
result = report.run(reference_data=reference, current_data=current)

output = ROOT / "drift/drift_report.html"
result.save_html(str(output))
print(f"Drift report saved to: {output}")
