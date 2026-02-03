'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Hospital, ArrowLeft, Play, Pause, SkipForward, AlertCircle, RotateCcw, XCircle } from 'lucide-react';

interface QueueEntry {
  id: string;
  token: string;
  patientName: string;
  type: 'normal' | 'priority' | 'emergency';
  status: 'waiting' | 'serving' | 'completed' | 'no-show';
  doctor: string;
  timeWaited: string;
}

export default function DashboardPage() {
  const [queuePaused, setQueuePaused] = useState(false);
  const initialEntries: QueueEntry[] = [
    {
      id: '1',
      token: 'TOKEN-001234',
      patientName: 'John Doe',
      type: 'normal',
      status: 'serving',
      doctor: 'Dr. Rajesh Kumar',
      timeWaited: '5 mins',
    },
    {
      id: '2',
      token: 'TOKEN-001235',
      patientName: 'Sarah Williams',
      type: 'normal',
      status: 'waiting',
      doctor: 'Dr. Rajesh Kumar',
      timeWaited: '15 mins',
    },
    {
      id: '3',
      token: 'TOKEN-001236',
      patientName: 'Michael Brown',
      type: 'priority',
      status: 'waiting',
      doctor: 'Dr. Priya Sharma',
      timeWaited: '8 mins',
    },
    {
      id: '4',
      token: 'TOKEN-001237',
      patientName: 'Emma Davis',
      type: 'normal',
      status: 'waiting',
      doctor: 'Dr. Rajesh Kumar',
      timeWaited: '22 mins',
    },
    {
      id: '5',
      token: 'TOKEN-001238',
      patientName: 'David Wilson',
      type: 'emergency',
      status: 'waiting',
      doctor: 'Dr. Priya Sharma',
      timeWaited: '1 min',
    },
    {
      id: '6',
      token: 'TOKEN-001239',
      patientName: 'Lisa Anderson',
      type: 'normal',
      status: 'completed',
      doctor: 'Dr. Rajesh Kumar',
      timeWaited: '35 mins',
    },
  ];

  // Sort entries: serving first, then emergency, priority, normal for waiting, then no-show, then completed
  const sortQueueEntries = (entries: QueueEntry[]) => {
    const serving = entries.filter((e) => e.status === 'serving');
    const waiting = entries.filter((e) => e.status === 'waiting');
    const noShow = entries.filter((e) => e.status === 'no-show');
    const completed = entries.filter((e) => e.status === 'completed');

    const typeOrder = { emergency: 0, priority: 1, normal: 2 };
    const sortedWaiting = waiting.sort((a, b) => typeOrder[a.type] - typeOrder[b.type]);

    return [...serving, ...sortedWaiting, ...noShow, ...completed];
  };

  const [queueEntries, setQueueEntries] = useState<QueueEntry[]>(sortQueueEntries(initialEntries));

  const handleStartQueue = () => {
    setQueuePaused(false);
  };

  const handlePauseQueue = () => {
    setQueuePaused(true);
  };

  const handleSkipToken = (id: string) => {
    setQueueEntries((prev) =>
      prev.map((entry) =>
        entry.id === id ? { ...entry, status: 'completed' as const } : entry
      )
    );
  };

  const handleMarkNoShow = (id: string) => {
    setQueueEntries((prev) => sortQueueEntries(
      prev.map((entry) =>
        entry.id === id ? { ...entry, status: 'no-show' as const } : entry
      )
    ));
  };

  const handleReaddPatient = (id: string) => {
    const noShowEntry = queueEntries.find((e) => e.id === id && e.status === 'no-show');
    if (noShowEntry) {
      const newToken: QueueEntry = {
        ...noShowEntry,
        id: String(Date.now()),
        token: `TOKEN-${String(Math.random()).slice(2, 8)}`,
        status: 'waiting' as const,
        timeWaited: '0 mins',
      };
      setQueueEntries((prev) => sortQueueEntries(
        prev.filter((e) => e.id !== id).concat(newToken)
      ));
    }
  };

  const handleAddEmergency = () => {
    const newEntry: QueueEntry = {
      id: String(Date.now()),
      token: `TOKEN-${String(Math.random()).slice(2, 8)}`,
      patientName: 'Emergency Patient',
      type: 'emergency',
      status: 'waiting',
      doctor: 'Dr. Rajesh Kumar',
      timeWaited: '0 mins',
    };
    setQueueEntries((prev) => sortQueueEntries([...prev, newEntry]));
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'emergency':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'priority':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default:
        return 'bg-blue-100 text-blue-700 border-blue-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'serving':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'completed':
        return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'no-show':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-blue-100 text-blue-700 border-blue-200';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'emergency':
        return 'Emergency';
      case 'priority':
        return 'Priority';
      default:
        return 'Normal';
    }
  };

  const servingCount = queueEntries.filter((e) => e.status === 'serving').length;
  const waitingCount = queueEntries.filter((e) => e.status === 'waiting').length;
  const completedCount = queueEntries.filter((e) => e.status === 'completed').length;

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <Hospital className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold text-foreground">RK Hospital Admin</span>
          </div>
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Home
            </Button>
          </Link>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row min-h-screen bg-background">
        {/* Sidebar */}
        <div className="hidden lg:block w-64 border-r border-border bg-white p-6">
          <h2 className="text-lg font-bold text-foreground mb-6">Navigation</h2>
          <nav className="space-y-2">
            <Link href="/dashboard">
              <Button variant="ghost" className="w-full justify-start text-primary font-semibold">
                Queue Management
              </Button>
            </Link>
            <Link href="/">
              <Button variant="ghost" className="w-full justify-start text-muted-foreground">
                Home
              </Button>
            </Link>
          </nav>

          <div className="mt-8 pt-8 border-t border-border">
            <h3 className="text-sm font-semibold text-foreground mb-4">Quick Stats</h3>
            <div className="space-y-3">
              <div className="rounded-lg bg-blue-50 border border-blue-200 p-3">
                <p className="text-xs text-muted-foreground">Currently Serving</p>
                <p className="text-2xl font-bold text-primary">{servingCount}</p>
              </div>
              <div className="rounded-lg bg-yellow-50 border border-yellow-200 p-3">
                <p className="text-xs text-muted-foreground">Waiting</p>
                <p className="text-2xl font-bold text-yellow-600">{waitingCount}</p>
              </div>
              <div className="rounded-lg bg-green-50 border border-green-200 p-3">
                <p className="text-xs text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold text-green-600">{completedCount}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6 sm:p-8">
          <div className="mx-auto max-w-7xl">
            {/* Page Title and Queue Controls */}
            <div className="mb-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-foreground">Queue Management</h1>
                  <p className="text-muted-foreground mt-1">General Medicine Department</p>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  {queuePaused ? (
                    <Button
                      onClick={handleStartQueue}
                      size="sm"
                      className="flex-1 sm:flex-none bg-green-600 hover:bg-green-700 text-white"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Start Queue
                    </Button>
                  ) : (
                    <Button
                      onClick={handlePauseQueue}
                      size="sm"
                      variant="outline"
                      className="flex-1 sm:flex-none bg-transparent"
                    >
                      <Pause className="h-4 w-4 mr-2" />
                      Pause Queue
                    </Button>
                  )}
                  <Button
                    onClick={handleAddEmergency}
                    size="sm"
                    className="flex-1 sm:flex-none bg-red-600 hover:bg-red-700 text-white"
                  >
                    <AlertCircle className="h-4 w-4 mr-2" />
                    Add Emergency
                  </Button>
                </div>
              </div>

              {/* Queue Status Alert */}
              {queuePaused && (
                <div className="rounded-lg bg-yellow-50 border border-yellow-200 p-4 flex gap-3">
                  <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-yellow-900">Queue Paused</h3>
                    <p className="text-sm text-yellow-800">
                      The queue is currently paused. Click "Start Queue" to resume serving patients.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 mb-8 sm:grid-cols-3">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Currently Serving
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-primary">{servingCount}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Waiting
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-accent">{waitingCount}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Completed Today
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-secondary">{completedCount}</p>
                </CardContent>
              </Card>
            </div>

            {/* Queue Table */}
            <Card>
              <CardHeader>
                <CardTitle>Doctor-wise Queue</CardTitle>
                <CardDescription>All tokens and their current status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="hover:bg-transparent">
                        <TableHead className="font-semibold">Token</TableHead>
                        <TableHead className="font-semibold">Patient Name</TableHead>
                        <TableHead className="font-semibold">Type</TableHead>
                        <TableHead className="font-semibold">Status</TableHead>
                        <TableHead className="font-semibold">Doctor</TableHead>
                        <TableHead className="font-semibold">Time Waited</TableHead>
                        <TableHead className="font-semibold text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {queueEntries.map((entry) => (
                        <TableRow key={entry.id} className="hover:bg-muted/50">
                          <TableCell className="font-semibold text-foreground">
                            {entry.token}
                          </TableCell>
                          <TableCell>{entry.patientName}</TableCell>
                          <TableCell>
                            <Badge className={`border ${getTypeColor(entry.type)}`}>
                              {getTypeLabel(entry.type)}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className={`border ${getStatusColor(entry.status)}`}>
                              {entry.status.charAt(0).toUpperCase() + entry.status.slice(1)}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-muted-foreground">{entry.doctor}</TableCell>
                          <TableCell className="text-muted-foreground">{entry.timeWaited}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex gap-2 justify-end">
                              {entry.status === 'waiting' && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleMarkNoShow(entry.id)}
                                  className="text-red-600 hover:text-red-700"
                                  title="Mark as No-Show"
                                >
                                  <XCircle className="h-4 w-4" />
                                </Button>
                              )}
                              {entry.status === 'no-show' && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleReaddPatient(entry.id)}
                                  className="text-blue-600 hover:text-blue-700"
                                  title="Re-add to Queue"
                                >
                                  <RotateCcw className="h-4 w-4" />
                                </Button>
                              )}
                              {entry.status !== 'completed' && entry.status !== 'no-show' && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleSkipToken(entry.id)}
                                  className="text-primary hover:text-primary/90"
                                  title="Mark as Completed"
                                >
                                  <SkipForward className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* Info Box */}
            <Card className="mt-8 border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="text-foreground">Queue Management Tips</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>• <span className="font-semibold">Emergency patients:</span> Served immediately regardless of position</p>
                <p>• <span className="font-semibold">Priority patients:</span> Served before normal patients</p>
                <p>• <span className="font-semibold">Mark as No-Show:</span> Patient failed to check in during grace period</p>
                <p>• <span className="font-semibold">Re-add Patient:</span> Move a no-show patient back to waiting queue with new token</p>
                <p>• <span className="font-semibold">Skip Token:</span> Mark a patient as completed after serving</p>
                <p>• <span className="font-semibold">Pause Queue:</span> Use this during breaks or special circumstances</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
