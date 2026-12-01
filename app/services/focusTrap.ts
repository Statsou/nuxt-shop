/**
 * FocusTrap — сервис управления клавиатурной навигацией внутри заданного DOM-контейнера.
 *
 * Используется глобальной модалкой для ограничения перемещения фокуса
 * при помощи Tab и Shift + Tab.
 *
 * Особенности:
 * - Работает с одним активным контейнером одновременно.
 * - При включении сохраняет элемент, который имел фокус до активации.
 * - Автоматически переводит фокус на первый доступный интерактивный элемент.
 * - Зацикливает навигацию между первым и последним доступными элементами.
 * - Не вмешивается в навигацию, если фокус находится за пределами контейнера.
 * - При отключении снимает обработчик событий и восстанавливает предыдущий фокус,
 *   если исходный элемент всё ещё присутствует в DOM.
 *
 * API:
 * - enable(container) — активирует ловушку для указанного контейнера.
 * - disable() — отключает ловушку и восстанавливает предыдущий фокус.
 *
 * Ограничения:
 * - Поддерживается только одна активная ловушка.
 * - Начальный фокус можно дополнительно переопределить из содержимого модалки.
 * По хорошему, переопределние фокуса делать через nextTick() (Зависит от архитектуры вызова сервиса)
 * Пример переопределния фокуса:
 * const buyButton = ref<HTMLButtonElement | null>(null)

    onMounted(async () => {
      await nextTick()
      buyButton.value?.focus()
    })
 */

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button',
  'input:not([type="hidden"])',
  'select',
  'textarea',
  'iframe',
  'audio[controls]',
  'video[controls]',
  'summary',
  '[contenteditable="true"]',
  '[tabindex]',
].join(',')

class FocusTrap {
  private container: HTMLElement | null = null
  private previousActiveElement: HTMLElement | null = null

  enable(container: HTMLElement) {
    // Если ловушка уже активна — сначала отключаем её
    this.disable()

    this.previousActiveElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

    this.container = container

    // Подписываемся на клавиатурные события контейнера
    this.container.addEventListener('keydown', this.handleKeydown)

    // Устанавливаем начальный фокус на первый интерактивный элемент
    this.getFocusableElements()[0]?.focus()
  }

  disable() {
    if (this.container) {
      this.container.removeEventListener('keydown', this.handleKeydown)
      this.container = null
    }

    if (this.previousActiveElement?.isConnected) {
      this.previousActiveElement.focus()
    }

    this.previousActiveElement = null
  }

  private handleKeydown = (event: KeyboardEvent) => {
    if (event.key !== 'Tab' || !this.container) return

    const activeElement = document.activeElement

    // Если фокус находится вне контейнера — не вмешиваемся в нативную навигацию
    if (!activeElement || !this.container.contains(activeElement)) return

    const elements = this.getFocusableElements()

    if (!elements.length) return

    const first = elements[0]
    const last = elements[elements.length - 1]

    if (!first || !last) return


    // Shift + Tab на первом элементе → последний
    if (event.shiftKey && activeElement === first) {
      event.preventDefault()
      last.focus()
    }

    // Tab на последнем элементе → первый
    else if (!event.shiftKey && activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  private getFocusableElements(): HTMLElement[] {
    if (!this.container) return []

    return Array.from(
      this.container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
    ).filter((element) => {
      const styles = getComputedStyle(element)

      return (
        element.tabIndex >= 0 &&
        !element.matches(':disabled') &&
        !element.closest('[inert], [aria-hidden="true"]') &&
        element.getClientRects().length > 0 &&
        styles.visibility === 'visible'
      )
    })
  }
}

export const focusTrap = new FocusTrap()
