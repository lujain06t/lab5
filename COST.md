# Azure AKS Cost Estimate

This is an illustrative monthly estimate for running the Churn API
on Azure Kubernetes Service (AKS). Prices vary by region, date,
VM type, disk size, traffic, and Azure agreement.

## Assumptions

- Region: East US (example only).
- One AKS cluster with a small system/user node pool.
- Two worker VMs, each approximately 2 vCPU and 8 GiB RAM.
- 730 hours per month.
- Managed disks and a modest amount of outbound traffic.
- Basic monitoring and container registry usage.
- Current lab environment runs locally on minikube ($0 cloud spend); the table above models a production-like AKS baseline.


## Estimated monthly costs (USD)

| Component | Planning estimate |
|---|---:|
| Two worker VMs (2 vCPU / 8 GiB each) | $140 |
| Managed OS disks | $10 |
| Load balancer and networking | $25 |
| Container registry | $5 |
| Log and metrics ingestion | $20 |
| Estimated total | **$200/month** |

The estimate excludes taxes, large outbound data transfer,
production-grade backup, and premium support. AKS cluster
management fees may depend on the selected pricing tier.

## Cost controls

- Use autoscaling and set minimum/maximum node counts.
- Set CPU and memory requests/limits for workloads.
- Use smaller VM sizes for development environments.
- Configure log retention and monitor ingestion volume.
- Stop or delete non-production resources when not in use.

For an actual deployment, recalculate using the
[Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/).
