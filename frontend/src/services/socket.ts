import { io, Socket } from 'socket.io-client';

class SocketService {
  private socket: Socket | null = null;
  private projectId: string | null = null;

  connect(token: string) {
    if (this.socket?.connected) return;

    this.socket = io(import.meta.env.VITE_API_URL || 'http://localhost:5000', {
      auth: {
        token,
      },
    });

    this.socket.on('connect', () => {
      console.log('Connected to server');
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from server');
    });

    this.socket.on('connect_error', (error) => {
      console.error('Connection error:', error);
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  joinProject(projectId: string) {
    if (this.socket && this.projectId !== projectId) {
      if (this.projectId) {
        this.socket.emit('leave-project', this.projectId);
      }
      this.socket.emit('join-project', projectId);
      this.projectId = projectId;
    }
  }

  leaveProject() {
    if (this.socket && this.projectId) {
      this.socket.emit('leave-project', this.projectId);
      this.projectId = null;
    }
  }

  onTaskUpdate(callback: (data: any) => void) {
    if (this.socket) {
      this.socket.on('task-updated', callback);
    }
  }

  emitTaskUpdate(data: any) {
    if (this.socket) {
      this.socket.emit('task-update', data);
    }
  }

  on(event: string, callback: (...args: any[]) => void) {
    if (this.socket) {
      this.socket.on(event, callback);
    }
  }

  off(event: string, callback?: (...args: any[]) => void) {
    if (this.socket) {
      this.socket.off(event, callback);
    }
  }
}

export const socketService = new SocketService();
