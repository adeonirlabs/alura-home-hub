import './styles.css'
import React from 'react'
import ReactDOMClient from 'react-dom/client'
import singleSpaReact from 'single-spa-react'
import Root from './root'

type SidebarProps = {
  domElement: HTMLElement
}

const lifecycles = singleSpaReact<SidebarProps>({
  React,
  ReactDOMClient,
  rootComponent: Root,
  domElementGetter: (props) => props.domElement,
})

export const { bootstrap, mount, unmount } = lifecycles
