---
title: Pipeline and alerts
summary: How LS4 images become public alerts.
---

The LS4 discovery pipeline is being run by the Lawrence Berkeley National Laboratory on the NERSC supercomputer. Data will be transferred from La Silla to LBNL, and the observations will be processed and new transient candidates identified using [SeeChange](https://github.com/c3-time-domain/SeeChange/blob/main/README.md), an open-source pipeline for analyzing time-domain observations.

Alerts will be generated for all sources detected at >5-sigma significance in difference imaging and distributed to the community via AVRO packets.
