import { expect, test } from 'claude-code/testing'

test('the hello pane draws on desktop and the terminal', async ($) => {
  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({
      plugin: 'hello-pane',
      component: 'Pane',
      requestId: 'hello',
      props: { title: 'Hello', isFocused: false, bodyColumns: 40, placement: 'dock', scroll: { offset: 0, bodyRows: 20 }, view: {} },
      surface,
    })

    expect((await ui.find({ type: 'Text', text: /Hello from a mod/ }))?.text).toBe('Hello from a mod')
    await ui.unmount()
  }
})
