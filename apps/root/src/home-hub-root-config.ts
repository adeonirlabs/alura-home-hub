import { defineCustomElements } from '@home-hub/ui/loader'
import { authStore, getUserHash } from '@home-hub/utils'
import { navigateToUrl, registerApplication, start } from 'single-spa'
import { constructApplications, constructLayoutEngine, constructRoutes } from 'single-spa-layout'

defineCustomElements()

const routes = constructRoutes(document.querySelector('#single-spa-layout') as HTMLTemplateElement)

const applications = constructApplications({
  routes,
  loadApp({ name }) {
    return import(/* webpackIgnore: true */ name)
  },
})

const layoutEngine = constructLayoutEngine({ routes, applications })

applications.forEach(registerApplication)

function getRedirectPath(): string | null {
  const { isAuthenticated, user } = authStore.getState()
  const isLoginPage = window.location.pathname === '/'

  if (isLoginPage && isAuthenticated && user) {
    return `/dashboard/${getUserHash(user.id)}`
  }

  if (!isLoginPage && !isAuthenticated) {
    return '/'
  }

  return null
}

const redirectPath = getRedirectPath()

if (redirectPath) {
  window.history.replaceState(null, '', redirectPath)
}

layoutEngine.activate()

authStore.subscribe(() => {
  const redirectPath = getRedirectPath()

  if (redirectPath) {
    navigateToUrl(redirectPath)
  }
})

start({ urlRerouteOnly: true })
