---
layout: ../../layouts/Site.astro
title: Shell Plugin Protocol
description: An open interoperability proposal for shell plugin services.
docs: true
---
# Shell Plugin Protocol

**Draft 1.2 · December 21, 2026**

SPP is a provisional name for an open interoperability proposal. A plugin's headless service can run unchanged on hosts that support its runtime and required capabilities. Each shell builds its own frontend and retains control over its architecture, runtime and native APIs.

[Read the full draft specification →](./specification/)

## The common contract

- **Core:** JSON messages, identity, capability negotiation, lifecycle, retained state, commands, events and errors. A service explicitly signals readiness, at which point its initial state becomes visible as a snapshot.
- **State and availability:** state belongs to the service instance and disappears on exit or crash. Absent state means unknown or unavailable. The host reports service availability and failure reasons separately.
- **Commands and events:** calls have a deadline and at most one terminal reply. Events are transient, with observable loss under backpressure. Commands must never be silently dropped.
- **Access and trust:** plugin interfaces are private by default. Plugins declare public or sensitive capabilities, and the host enforces access before delivery. The draft assumes trusted plugins running with the user's authority.

## Profiles and capabilities

The proposed minimum conformance is Core plus at least one standardized execution profile. `exec`, using JSON lines over standard input and output, is the recommended interoperability baseline. `luau@1` is a provisional profile. Capability support is declared and negotiated individually, so conformance and compatibility with a particular plugin are separate questions.

| Status | Scope |
| --- | --- |
| Specified | Core envelope, handshake, readiness, state, availability, commands, lifecycle and access model. `exec`, `system.log`, `system.exec@1`. |
| Provisional | Events and backpressure, frontend connections, `luau@1`, package manifest, conformance suite and reference host. `system.fs@1`, `system.http@1`, `system.clipboard@1`, `system.open@1`, `shell.notify@1`, `shell.outputs@1`. |
| Deferred | Further capabilities, service interface descriptions, provider discovery and consent, process isolation, the separate Noctalia compatibility profile, naming and governance. |

## Where things stand

Two compatibility experiments exercised five unchanged Noctalia services, including Bitwarden in a logged-out state. In the second experiment, a dedicated compatibility store passed all 10 acceptance tests and matched all 8 recorded Noctalia behaviors. The research phase is closed, and the separate compatibility profile is parked.

Splinter now hosts trusted `exec` services through an adapter based on Draft 1.2. The Python example passed a headless integration test and ran on the live bus, where it published state, answered a command and restarted after being killed. The next portability test is a service running under both the reference host and Splinter, each with its own frontend. Reciprocity with Noctalia remains deferred.

SPP remains a proposal. Standardization requires a second independent host to implement it and share control of it. Naming, governance and several technical decisions remain open for prospective co-designers.

## Get involved

If you maintain a shell or write plugins, your use cases can help shape the contract. Follow the [Splinter organization](https://github.com/splinter-shell) as the proposal develops.
