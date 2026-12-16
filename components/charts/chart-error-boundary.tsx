"use client";

import { Component, type ReactNode } from "react";

/** Keeps a chart rendering failure from taking down the page; the data table remains available. */
export class ChartErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.error("[chart]", error);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
