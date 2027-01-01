import type { Meta, StoryObj } from '@storybook/react-vite'
import { App } from './App'
import { Euler as EulerSection } from './components/Euler'

const meta: Meta = { title: 'Site' }
export default meta

export const WholePage: StoryObj = { render: () => <App /> }
export const Euler: StoryObj = { render: () => <EulerSection />, parameters: { layout: 'padded' } }
