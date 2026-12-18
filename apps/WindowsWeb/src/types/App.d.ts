interface AppWindowProps {
	app: App;
}

interface App {
	shortName: string;
	fullName: string;
	processName: import('@/components/Apps/apps').Process;
	icon: React.ReactNode;
	Window: React.ComponentType<AppWindowProps> | null;
	initialSize?: { width?: number; height?: number };
}

interface ExecutableIconProps {
	app: App;
}
