---
layout: ../../layouts/Site.astro
title: Shell Plugin Protocol
description: An open interoperability proposal for shell plugin services.
docs: true
---
# Shell Plugin Protocol

**SPP is a provisional name for an open interoperability proposal.** The current draft explores a shared contract between desktop shell hosts and plugin services.

## One service, many frontends

A plugin can provide a headless backend that runs unchanged on conforming hosts. Each shell owns its frontend and decides how to integrate the service into its desktop.

## What the protocol covers

- Messages, identity, handshake and lifecycle.
- Retained state, commands, events and availability.
- Versioned host capabilities and runtime profiles.
- Explicit trust and access rules.

## Where things stand

The research phase has produced two compatibility spikes. Implementation and independent validation are the next step, starting with Splinter. Some protocol elements are specified, while others remain provisional or deferred.

The proposal aims for shared ownership across independent implementations. Naming and governance are still open decisions.

## Get involved

If you maintain a shell or write plugins, your use cases can help shape the contract. Follow the [Splinter organization](https://github.com/splinter-shell) as the proposal develops.
