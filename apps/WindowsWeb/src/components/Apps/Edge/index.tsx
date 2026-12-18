import {
	Box,
	Button,
	Heading,
	HStack,
	Input,
	Link,
	Stack,
	Text,
} from '@chakra-ui/react';

const quickLinks = [
	{ label: 'Bing', href: 'https://www.bing.com/' },
	{ label: 'Wikipedia', href: 'https://www.wikipedia.org/' },
	{ label: 'Microsoft', href: 'https://www.microsoft.com/' },
];

/** A local start page keeps Edge usable when a website blocks iframes. */
export function Edge() {
	return (
		<Stack h="full" p={6} spacing={6}>
			<Heading size="md">Microsoft Edge</Heading>
			<Text>Search the web or open a favorite website.</Text>
			<Box
				action="https://www.bing.com/search"
				as="form"
				method="get"
				target="_blank"
			>
				<HStack>
					<Input
						required
						aria-label="Search the web"
						name="q"
						placeholder="Search the web"
					/>
					<Button type="submit">Search</Button>
				</HStack>
			</Box>
			<HStack flexWrap="wrap" spacing={4}>
				{quickLinks.map((link) => (
					<Link
						key={link.label}
						isExternal
						color="blue.500"
						href={link.href}
					>
						{link.label}
					</Link>
				))}
			</HStack>
		</Stack>
	);
}
