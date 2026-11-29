import type { Register } from 'claude-code'

const PANE_ID = 'hello'

export const register: Register = (on) => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'hello',
      description: 'Open a small hello pane (mod smoke test)',
    })

    return next(e)
  })

  on('command.run', { command: 'hello' }, async ($) => {
    const { isPlaced } = await $.ui.open({ id: PANE_ID, title: 'Hello' })

    return { text: isPlaced ? 'Hello pane opened.' : 'No surface draws panes here.' }
  })

  on('ui.render', { component: 'Pane' }, async ($, e, next) => {
    if (e.requestId !== PANE_ID) {
      return next(e)
    }

    const { Box, Text } = $.ui.resolve(e)

    return (
      <Box flexDirection="column" padding={1}>
        <Text bold>Hello from a mod</Text>
        <Text dimColor>surface: {e.surface}</Text>
      </Box>
    )
  })
}
