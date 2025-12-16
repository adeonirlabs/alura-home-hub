/* eslint-disable */
/* tslint:disable */
/* auto-generated vue proxies */
import { defineContainer, type StencilVueComponent } from '@stencil/vue-output-target/runtime';

import type { JSX } from '@home-hub/ui';

import { defineCustomElements } from '@home-hub/ui/loader';

defineCustomElements();

export const UiButton: StencilVueComponent<JSX.UiButton> = /*@__PURE__*/ defineContainer<JSX.UiButton>('ui-button', undefined, [
  'variant',
  'size',
  'disabled',
  'loading',
  'class',
  'type',
  'uiClick'
], [
  'uiClick'
]);


export const UiCheckbox: StencilVueComponent<JSX.UiCheckbox> = /*@__PURE__*/ defineContainer<JSX.UiCheckbox>('ui-checkbox', undefined, [
  'checked',
  'indeterminate',
  'disabled',
  'class',
  'name',
  'value',
  'uiChange'
], [
  'uiChange'
]);


export const UiInput: StencilVueComponent<JSX.UiInput> = /*@__PURE__*/ defineContainer<JSX.UiInput>('ui-input', undefined, [
  'value',
  'type',
  'placeholder',
  'disabled',
  'class',
  'name',
  'inputId',
  'uiInput',
  'uiChange',
  'uiBlur'
], [
  'uiInput',
  'uiChange',
  'uiBlur'
]);


export const UiLabel: StencilVueComponent<JSX.UiLabel> = /*@__PURE__*/ defineContainer<JSX.UiLabel>('ui-label', undefined, [
  'htmlFor',
  'class'
]);


export const UiLink: StencilVueComponent<JSX.UiLink> = /*@__PURE__*/ defineContainer<JSX.UiLink>('ui-link', undefined, [
  'href',
  'target',
  'class'
]);


export const UiTextarea: StencilVueComponent<JSX.UiTextarea> = /*@__PURE__*/ defineContainer<JSX.UiTextarea>('ui-textarea', undefined, [
  'value',
  'placeholder',
  'disabled',
  'rows',
  'class',
  'name',
  'textareaId',
  'uiInput',
  'uiChange',
  'uiBlur'
], [
  'uiInput',
  'uiChange',
  'uiBlur'
]);

