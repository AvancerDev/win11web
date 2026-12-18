'use client';

import { Box, Heading, HStack, Stack, Text } from '@chakra-ui/react';

import { AppContent } from './AppContent';

/**
 * Shared content for apps that do not need a separate page. Passing
 * the current app through the window provider keeps every launchable
 * app useful instead of rendering an empty icon-only window.
 */
export function AppWindow({ app }: AppWindowProps) {
	return (
		<Stack h="full" minH="320px" overflowY="auto" p={6} spacing={5}>
			<HStack align="center" spacing={4}>
				<Box boxSize="48px" flexShrink={0}>
					{app.icon}
				</Box>
				<Box>
					<Heading size="md">{app.fullName}</Heading>
					<Text color="gray.500" fontSize="sm">
						Windows 11 Web
					</Text>
				</Box>
			</HStack>
			<AppContent app={app} />
		</Stack>
	);
}
