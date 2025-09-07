import React from "react";
import App from "next/app";
import { createOvermind, createOvermindSSR, rehydrate } from "overmind";
import { Provider } from "overmind-react";
import { config } from "../overmind";

class MyApp extends App {
  
  
  constructor(props) {
    super(props);

    const mutations = props.pageProps.mutations || [];

    if (typeof window !== "undefined") {
      
      
      this.overmind = createOvermind(config);
      this.overmind.actions.changePage(mutations);
    } else {
      
      
      this.overmind = createOvermindSSR(config);
      rehydrate(this.overmind.state, mutations);
    }
  }
  
  
  componentDidUpdate() {
    
    this.overmind.actions.changePage(this.props.pageProps.mutations || []);
  }
  
  
  render() {
    const { Component } = this.props;

    return (
      <Provider value={this.overmind}>
        <Component />
      </Provider>
    );
  }
}

export default MyApp;
