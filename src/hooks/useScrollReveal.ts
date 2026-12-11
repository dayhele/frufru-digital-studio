import { useEffect, type RefObject } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

const selector = '[data-scroll-reveal]'
const unfinished = '[data-reveal-state="pending"], [data-reveal-state="entered"]'

export function useScrollReveal(content: RefObject<HTMLElement | null>) {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const scope = content.current?.parentElement
    if (!scope || reduced || typeof IntersectionObserver === 'undefined') return

    const nextCardAt = new WeakMap<Element, number>()
    const entrance = new IntersectionObserver(entries => {
      const now = performance.now()
      entries.sort((a, b) =>
        a.boundingClientRect.top - b.boundingClientRect.top ||
        a.boundingClientRect.left - b.boundingClientRect.left
      )
      for (const entry of entries) {
        const element = entry.target
        if (!entry.isIntersecting || entry.intersectionRatio < .01 || !scope.contains(element)) continue
        if (element.getAttribute('data-reveal-state') !== 'pending') continue
        if (element.matches(':focus-within')) {
          element.setAttribute('data-reveal-state', 'seen')
          continue
        }
        if (element instanceof HTMLElement && element.dataset.scrollReveal === 'card') {
          const group = element.closest('[data-reveal-group]') ?? element.parentElement ?? scope
          const start = Math.min(now + 450, Math.max(now, nextCardAt.get(group) ?? now))
          element.style.setProperty('--reveal-delay', `${Math.round(start - now)}ms`)
          nextCardAt.set(group, start + 150)
        }
        element.setAttribute('data-reveal-state', 'entered')
      }
    }, { rootMargin: '0px 0px -5% 0px', threshold: .01 })

    // A small buffer keeps the entrance motion from re-arming itself at the viewport edge.
    const exit = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting && scope.contains(entry.target)) {
          entry.target.setAttribute('data-reveal-state', 'pending')
        }
      }
    }, { rootMargin: '32px 0px' })

    function visit(node: Node, action: (element: Element) => void) {
      if (!(node instanceof Element)) return
      if (node.matches(selector)) action(node)
      node.querySelectorAll(selector).forEach(action)
    }

    function watch(element: Element) {
      if (element.hasAttribute('data-reveal-state')) return
      element.setAttribute('data-reveal-state', 'pending')
      entrance.observe(element)
      exit.observe(element)
    }

    function clear(element: Element) {
      element.removeAttribute('data-reveal-state')
      if (element instanceof HTMLElement) element.style.removeProperty('--reveal-delay')
    }

    function revealFocused(event: FocusEvent) {
      const target = event.target
      if (!(target instanceof Element)) return
      let element = target.closest(unfinished)
      while (element) {
        element.setAttribute('data-reveal-state', 'seen')
        element = element.parentElement?.closest(unfinished) ?? null
      }
    }

    function finish(event: AnimationEvent) {
      if (event.animationName === 'scroll-enter' && event.target instanceof Element) {
        event.target.setAttribute('data-reveal-state', 'seen')
      }
    }

    visit(scope, watch)
    const changes = new MutationObserver(records => {
      for (const { addedNodes, removedNodes } of records) {
        removedNodes.forEach(node => visit(node, element => {
          if (scope.contains(element)) return
          entrance.unobserve(element)
          exit.unobserve(element)
          clear(element)
        }))
        addedNodes.forEach(node => visit(node, watch))
      }
    })
    changes.observe(scope, { childList: true, subtree: true })
    scope.addEventListener('focusin', revealFocused)
    scope.addEventListener('animationend', finish)

    return () => {
      changes.disconnect()
      entrance.disconnect()
      exit.disconnect()
      scope.removeEventListener('focusin', revealFocused)
      scope.removeEventListener('animationend', finish)
      scope.querySelectorAll('[data-reveal-state]').forEach(clear)
    }
  }, [content, reduced])
}
