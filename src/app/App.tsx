import { Theme, Flex, Text, Button } from '@radix-ui/themes'

export const App = () => {
	return (
		<Theme>
			<Flex
				direction='column'
				gap='4'
				style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}
			>
				<Text size='8' weight='bold'>
					Hello from Radix Themes :)
				</Text>
				<Text size='5'>Your app is now set up with Radix Themes!</Text>
				<Flex gap='2'>
					<Button size='3'>Let's go</Button>
					<Button size='3' variant='soft'>
						Learn more
					</Button>
				</Flex>
			</Flex>
		</Theme>
	)
}
