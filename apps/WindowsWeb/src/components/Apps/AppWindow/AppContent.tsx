'use client';

import Image from 'next/image';
import {
	type FormEvent,
	type PointerEvent as ReactPointerEvent,
	useCallback,
	useEffect,
	useRef,
	useState,
} from 'react';
import {
	Box,
	Button,
	chakra,
	Checkbox,
	Grid,
	Heading,
	HStack,
	Input,
	Link,
	List,
	ListItem,
	SimpleGrid,
	Text,
	Textarea,
	VStack,
} from '@chakra-ui/react';

import Wallpapers1 from '@/public/wallpapers/1-win11.jpg';
import Wallpapers2 from '@/public/wallpapers/2-win11.jpg';
import Wallpapers3 from '@/public/wallpapers/3-win11.png';
import Wallpapers4 from '@/public/wallpapers/4-win11.jpg';

type Operator = '+' | '-' | '*' | '/';

function calculate(a: number, b: number, operator: Operator) {
	switch (operator) {
		case '+':
			return a + b;
		case '-':
			return a - b;
		case '*':
			return a * b;
		case '/':
			return b === 0 ? 0 : a / b;
		default:
			return b;
	}
}

function Calculator() {
	const [display, setDisplay] = useState('0');
	const [accumulator, setAccumulator] = useState<number | null>(null);
	const [operator, setOperator] = useState<Operator | null>(null);
	const [waitingForOperand, setWaitingForOperand] = useState(false);

	const clear = () => {
		setDisplay('0');
		setAccumulator(null);
		setOperator(null);
		setWaitingForOperand(false);
	};

	const inputDigit = (digit: string) => {
		if (waitingForOperand) {
			setDisplay(digit);
			setWaitingForOperand(false);
			return;
		}

		setDisplay((current) =>
			current === '0' ? digit : `${current}${digit}`
		);
	};

	const inputDecimal = () => {
		if (waitingForOperand) {
			setDisplay('0.');
			setWaitingForOperand(false);
			return;
		}

		if (!display.includes('.')) setDisplay(`${display}.`);
	};

	const chooseOperator = (nextOperator: Operator) => {
		const value = Number(display);

		if (accumulator !== null && operator && !waitingForOperand) {
			const result = calculate(accumulator, value, operator);
			setAccumulator(result);
			setDisplay(String(result));
		} else {
			setAccumulator(value);
		}

		setOperator(nextOperator);
		setWaitingForOperand(true);
	};

	const equals = () => {
		if (accumulator === null || !operator) return;

		const result = calculate(accumulator, Number(display), operator);
		setDisplay(String(result));
		setAccumulator(null);
		setOperator(null);
		setWaitingForOperand(true);
	};

	const buttons: { label: string; onClick: () => void }[] = [
		{ label: 'C', onClick: clear },
		{
			label: '±',
			onClick: () => {
				setDisplay((current) => String(-Number(current)));
			},
		},
		{
			label: '%',
			onClick: () => {
				setDisplay(String(Number(display) / 100));
			},
		},
		{
			label: '÷',
			onClick: () => {
				chooseOperator('/');
			},
		},
		{
			label: '7',
			onClick: () => {
				inputDigit('7');
			},
		},
		{
			label: '8',
			onClick: () => {
				inputDigit('8');
			},
		},
		{
			label: '9',
			onClick: () => {
				inputDigit('9');
			},
		},
		{
			label: '×',
			onClick: () => {
				chooseOperator('*');
			},
		},
		{
			label: '4',
			onClick: () => {
				inputDigit('4');
			},
		},
		{
			label: '5',
			onClick: () => {
				inputDigit('5');
			},
		},
		{
			label: '6',
			onClick: () => {
				inputDigit('6');
			},
		},
		{
			label: '−',
			onClick: () => {
				chooseOperator('-');
			},
		},
		{
			label: '1',
			onClick: () => {
				inputDigit('1');
			},
		},
		{
			label: '2',
			onClick: () => {
				inputDigit('2');
			},
		},
		{
			label: '3',
			onClick: () => {
				inputDigit('3');
			},
		},
		{
			label: '+',
			onClick: () => {
				chooseOperator('+');
			},
		},
		{
			label: '0',
			onClick: () => {
				inputDigit('0');
			},
		},
		{ label: '.', onClick: inputDecimal },
		{ label: '=', onClick: equals },
	];

	return (
		<VStack spacing={4}>
			<Text
				aria-live="polite"
				bg="blackAlpha.100"
				borderRadius="md"
				data-testid="calculator-display"
				fontSize="3xl"
				minH="64px"
				p={4}
				textAlign="right"
				w="full"
			>
				{display}
			</Text>
			<Grid gap={2} templateColumns="repeat(4, 1fr)" w="full">
				{buttons.map((button) => (
					<Button
						key={button.label}
						aria-label={button.label}
						size="lg"
						onClick={button.onClick}
					>
						{button.label}
					</Button>
				))}
			</Grid>
		</VStack>
	);
}

interface Task {
	id: number;
	label: string;
	done: boolean;
}

function Tasks() {
	const [tasks, setTasks] = useState<Task[]>([
		{ id: 1, label: 'Review project notes', done: false },
		{ id: 2, label: 'Take a break', done: true },
	]);
	const [newTask, setNewTask] = useState('');

	const addTask = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const label = newTask.trim();
		if (!label) return;

		setTasks((current) => [
			...current,
			{ id: Date.now(), label, done: false },
		]);
		setNewTask('');
	};

	const toggleTask = (id: number) => {
		setTasks((current) =>
			current.map((task) =>
				task.id === id ? { ...task, done: !task.done } : task
			)
		);
	};

	const deleteTask = (id: number) => {
		setTasks((current) => current.filter((task) => task.id !== id));
	};

	return (
		<VStack align="stretch" spacing={4}>
			<form onSubmit={addTask}>
				<HStack>
					<Input
						aria-label="New task"
						placeholder="Add a task"
						value={newTask}
						onChange={(event) => {
							setNewTask(event.target.value);
						}}
					/>
					<Button type="submit">Add</Button>
				</HStack>
			</form>
			<List spacing={3}>
				{tasks.map((task) => (
					<ListItem key={task.id}>
						<HStack justifyContent="space-between">
							<Checkbox
								isChecked={task.done}
								onChange={() => {
									toggleTask(task.id);
								}}
							>
								<Text
									textDecoration={task.done ? 'line-through' : 'none'}
								>
									{task.label}
								</Text>
							</Checkbox>
							<Button
								aria-label={`Delete ${task.label}`}
								size="sm"
								variant="ghost"
								onClick={() => {
									deleteTask(task.id);
								}}
							>
								Delete
							</Button>
						</HStack>
					</ListItem>
				))}
			</List>
		</VStack>
	);
}

function Whiteboard() {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const isDrawing = useRef(false);
	const lastPoint = useRef({ x: 0, y: 0 });

	const clearCanvas = useCallback(() => {
		const canvas = canvasRef.current;
		const context = canvas?.getContext('2d');
		if (!canvas || !context) return;

		context.fillStyle = '#ffffff';
		context.fillRect(0, 0, canvas.width, canvas.height);
		context.strokeStyle = '#2563eb';
		context.lineWidth = 3;
		context.lineCap = 'round';
	}, []);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		canvas.width = 800;
		canvas.height = 450;
		clearCanvas();
	}, [clearCanvas]);

	const getPoint = (event: ReactPointerEvent<HTMLCanvasElement>) => {
		const canvas = canvasRef.current;
		if (!canvas) return { x: 0, y: 0 };

		const rect = canvas.getBoundingClientRect();
		return {
			x: (event.clientX - rect.left) * (canvas.width / rect.width),
			y: (event.clientY - rect.top) * (canvas.height / rect.height),
		};
	};

	const startDrawing = (
		event: ReactPointerEvent<HTMLCanvasElement>
	) => {
		event.preventDefault();
		isDrawing.current = true;
		lastPoint.current = getPoint(event);
		event.currentTarget.setPointerCapture(event.pointerId);
	};

	const draw = (event: ReactPointerEvent<HTMLCanvasElement>) => {
		if (!isDrawing.current) return;

		const context = canvasRef.current?.getContext('2d');
		if (!context) return;

		const point = getPoint(event);
		context.beginPath();
		context.moveTo(lastPoint.current.x, lastPoint.current.y);
		context.lineTo(point.x, point.y);
		context.stroke();
		lastPoint.current = point;
	};

	const stopDrawing = () => {
		isDrawing.current = false;
	};

	return (
		<VStack align="stretch" spacing={3}>
			<HStack justifyContent="space-between">
				<Text>Draw with your mouse, pen, or finger.</Text>
				<Button size="sm" onClick={clearCanvas}>
					Clear canvas
				</Button>
			</HStack>
			<chakra.canvas
				ref={canvasRef}
				aria-label="Whiteboard canvas"
				bg="white"
				border="1px solid"
				borderColor="gray.300"
				borderRadius="md"
				cursor="crosshair"
				h="400px"
				sx={{ touchAction: 'none' }}
				w="100%"
				onPointerCancel={stopDrawing}
				onPointerDown={startDrawing}
				onPointerMove={draw}
				onPointerUp={stopDrawing}
			/>
		</VStack>
	);
}

function Word() {
	const [text, setText] = useState(
		'Start writing your document here.'
	);
	const [saved, setSaved] = useState(false);

	return (
		<VStack align="stretch" spacing={3}>
			<Textarea
				aria-label="Document text"
				minH="300px"
				value={text}
				onChange={(event) => {
					setText(event.target.value);
					setSaved(false);
				}}
			/>
			<HStack justifyContent="space-between">
				<Button
					onClick={() => {
						setSaved(true);
					}}
				>
					Save
				</Button>
				{saved ? (
					<Text role="status">Saved for this session</Text>
				) : null}
			</HStack>
		</VStack>
	);
}

const photos = [
	{ src: Wallpapers1, alt: 'Windows 11 blue wallpaper' },
	{ src: Wallpapers2, alt: 'Windows 11 landscape wallpaper' },
	{ src: Wallpapers3, alt: 'Windows 11 abstract wallpaper' },
	{ src: Wallpapers4, alt: 'Windows 11 colorful wallpaper' },
];

function Photos() {
	const [selectedPhoto, setSelectedPhoto] = useState(photos[0]!);

	return (
		<VStack align="stretch" spacing={4}>
			<SimpleGrid columns={{ base: 2, md: 4 }} spacing={3}>
				{photos.map((photo) => (
					<Box
						key={photo.alt}
						aria-label={`Show ${photo.alt}`}
						as="button"
						border="2px solid"
						borderColor={
							selectedPhoto.alt === photo.alt
								? 'blue.500'
								: 'transparent'
						}
						borderRadius="md"
						overflow="hidden"
						p={0}
						type="button"
						onClick={() => {
							setSelectedPhoto(photo);
						}}
					>
						<Image
							alt={photo.alt}
							height={120}
							src={photo.src}
							width={180}
						/>
					</Box>
				))}
			</SimpleGrid>
			<Image
				alt={selectedPhoto.alt}
				height={360}
				src={selectedPhoto.src}
				width={640}
			/>
		</VStack>
	);
}

type FolderName = 'This PC' | 'Documents' | 'Pictures' | 'Downloads';

interface FileSystemNode {
	folders: FolderName[];
	files: string[];
}

const fileSystem: Record<FolderName, FileSystemNode> = {
	'This PC': {
		folders: ['Documents', 'Pictures', 'Downloads'],
		files: ['Read me.txt'],
	},
	Documents: {
		folders: [],
		files: ['Project notes.txt', 'Budget.xlsx'],
	},
	Pictures: {
		folders: [],
		files: ['Wallpaper.jpg', 'Screenshot.png'],
	},
	Downloads: { folders: [], files: ['Installer.exe', 'Archive.zip'] },
};

function FileExplorer() {
	const [folder, setFolder] = useState<FolderName>('This PC');
	const [selectedFile, setSelectedFile] = useState('');
	const currentFolder = fileSystem[folder];

	const openFolder = (name: FolderName) => {
		setFolder(name);
		setSelectedFile('');
	};

	return (
		<HStack align="stretch" spacing={4}>
			<VStack align="stretch" minW="150px" spacing={1}>
				{Object.keys(fileSystem).map((name) => (
					<Button
						key={name}
						variant={folder === name ? 'solid' : 'ghost'}
						onClick={() => {
							openFolder(name as FolderName);
						}}
					>
						{name}
					</Button>
				))}
			</VStack>
			<VStack align="stretch" flex={1} spacing={2}>
				<Heading size="sm">{folder}</Heading>
				<List spacing={1}>
					{[...currentFolder.folders, ...currentFolder.files].map(
						(entry) => {
							const isFolder = currentFolder.folders.some(
								(name) => name === entry
							);
							return (
								<ListItem key={entry}>
									<Button
										justifyContent="flex-start"
										variant="ghost"
										w="full"
										onClick={() => {
											if (isFolder) openFolder(entry as FolderName);
											else setSelectedFile(entry);
										}}
									>
										{isFolder ? '📁 ' : '📄 '}
										{entry}
									</Button>
								</ListItem>
							);
						}
					)}
				</List>
				{selectedFile ? (
					<Text fontSize="sm">Selected: {selectedFile}</Text>
				) : null}
			</VStack>
		</HStack>
	);
}

const messages = [
	{
		sender: 'Windows team',
		subject: 'Welcome to Windows 11 Web',
		body: 'Your desktop is ready. Explore the apps from the Start menu.',
	},
	{
		sender: 'Microsoft Store',
		subject: 'Your library is up to date',
		body: 'No new updates are waiting for you right now.',
	},
	{
		sender: 'Calendar',
		subject: 'A quiet day ahead',
		body: 'You have no events scheduled for today.',
	},
];

function Mail() {
	const [selectedMessage, setSelectedMessage] = useState(0);
	const message = messages[selectedMessage]!;

	return (
		<HStack align="stretch" spacing={4}>
			<VStack align="stretch" minW="220px" spacing={2}>
				{messages.map((item, index) => (
					<Button
						key={item.subject}
						variant={selectedMessage === index ? 'solid' : 'ghost'}
						onClick={() => {
							setSelectedMessage(index);
						}}
					>
						<VStack align="start" spacing={0}>
							<Text fontSize="xs">{item.sender}</Text>
							<Text fontSize="sm" noOfLines={1}>
								{item.subject}
							</Text>
						</VStack>
					</Button>
				))}
			</VStack>
			<VStack align="start" flex={1} spacing={3}>
				<Heading size="sm">{message.subject}</Heading>
				<Text fontSize="sm" fontWeight="semibold">
					{message.sender}
				</Text>
				<Text>{message.body}</Text>
			</VStack>
		</HStack>
	);
}

interface ChatMessage {
	id: number;
	author: string;
	text: string;
}

function Chat() {
	const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
		{
			id: 1,
			author: 'Windows',
			text: 'Hello! How can I help you today?',
		},
	]);
	const [draft, setDraft] = useState('');

	const sendMessage = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const text = draft.trim();
		if (!text) return;

		setChatMessages((current) => [
			...current,
			{ id: Date.now(), author: 'You', text },
		]);
		setDraft('');
	};

	return (
		<VStack align="stretch" spacing={3}>
			<Box maxH="300px" overflowY="auto">
				<VStack align="stretch" spacing={2}>
					{chatMessages.map((message) => (
						<Box
							key={message.id}
							alignSelf={
								message.author === 'You' ? 'flex-end' : 'flex-start'
							}
							bg={
								message.author === 'You'
									? 'blue.500'
									: 'blackAlpha.100'
							}
							borderRadius="lg"
							color={message.author === 'You' ? 'white' : 'inherit'}
							maxW="80%"
							p={3}
						>
							<Text fontSize="xs" fontWeight="semibold">
								{message.author}
							</Text>
							<Text>{message.text}</Text>
						</Box>
					))}
				</VStack>
			</Box>
			<form onSubmit={sendMessage}>
				<HStack>
					<Input
						aria-label="Message"
						placeholder="Type a message"
						value={draft}
						onChange={(event) => {
							setDraft(event.target.value);
						}}
					/>
					<Button type="submit">Send</Button>
				</HStack>
			</form>
		</VStack>
	);
}

const initialDeck = [
	'A♠',
	'K♠',
	'Q♠',
	'J♠',
	'10♠',
	'9♠',
	'8♠',
];

function Solitaire() {
	const [deck, setDeck] = useState(initialDeck);
	const [discardedCard, setDiscardedCard] = useState<string | null>(
		null
	);

	const drawCard = () => {
		const card = deck[0];
		if (!card) return;

		setDeck(deck.slice(1));
		setDiscardedCard(card);
	};

	const newGame = () => {
		setDeck(initialDeck);
		setDiscardedCard(null);
	};

	return (
		<VStack spacing={5}>
			<Text>Draw pile: {deck.length} cards</Text>
			<HStack>
				<Button isDisabled={deck.length === 0} onClick={drawCard}>
					Draw card
				</Button>
				<Button variant="outline" onClick={newGame}>
					New game
				</Button>
			</HStack>
			<Box
				alignItems="center"
				border="2px solid"
				borderColor="gray.300"
				borderRadius="lg"
				display="flex"
				justifyContent="center"
				minH="180px"
				minW="120px"
			>
				{discardedCard ? (
					<Heading size="2xl">{discardedCard}</Heading>
				) : (
					<Text color="gray.500">Draw a card to begin</Text>
				)}
			</Box>
		</VStack>
	);
}

const genericAppDetails: Partial<
	Record<
		App['processName'],
		{ description: string; items: string[]; url: string }
	>
> = {
	office: {
		description:
			'Create and edit documents from your Windows desktop.',
		items: ['Word', 'Excel', 'PowerPoint', 'OneNote'],
		url: 'https://www.office.com/',
	},
	store: {
		description: 'Discover apps, games, and digital content.',
		items: ['Apps', 'Games', 'Movies & TV', 'Music'],
		url: 'https://apps.microsoft.com/',
	},
	xbox: {
		description:
			'Your game library and Xbox companions in one place.',
		items: [
			'My games',
			'Achievements',
			'Xbox Game Pass',
			'Community',
		],
		url: 'https://www.xbox.com/',
	},
	instagram: {
		description:
			'A simple place to browse photos and discover new moments.',
		items: ['Home feed', 'Discover', 'Saved', 'Profile'],
		url: 'https://www.instagram.com/',
	},
};

function GenericApp({ app }: AppWindowProps) {
	const details = genericAppDetails[app.processName];

	if (!details) {
		return <Text>This app is ready to use in Windows 11 Web.</Text>;
	}

	return (
		<VStack align="stretch" spacing={5}>
			<Text>{details.description}</Text>
			<SimpleGrid columns={{ base: 1, md: 2 }} spacing={3}>
				{details.items.map((item) => (
					<Box
						key={item}
						border="1px solid"
						borderColor="gray.300"
						borderRadius="md"
						p={4}
					>
						<Text fontWeight="semibold">{item}</Text>
					</Box>
				))}
			</SimpleGrid>
			<Link
				isExternal
				color="blue.500"
				fontWeight="semibold"
				href={details.url}
			>
				Open the official website
			</Link>
		</VStack>
	);
}

export function AppContent({ app }: AppWindowProps) {
	switch (app.processName) {
		case 'calculator':
			return <Calculator />;
		case 'tasks':
			return <Tasks />;
		case 'whiteboard':
			return <Whiteboard />;
		case 'word':
			return <Word />;
		case 'photos':
			return <Photos />;
		case 'fileExplorer':
			return <FileExplorer />;
		case 'mail':
			return <Mail />;
		case 'chat':
			return <Chat />;
		case 'solitaire':
			return <Solitaire />;
		default:
			return <GenericApp app={app} />;
	}
}
