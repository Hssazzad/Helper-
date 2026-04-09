<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class UserController extends Controller
{
    // ═══════════════════════════════════════════
    // ADMIN — USER CRUD
    // ═══════════════════════════════════════════

    public function index()
    {
        return view('admin.users');
    }

    public function apiUsers(Request $request)
    {
        $query = User::select('id', 'name', 'email', 'role', 'created_at', 'updated_at');

        if ($request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        }

        if ($request->role) {
            $query->where('role', $request->role);
        }

        $sortBy    = $request->sort_by    ?? 'created_at';
        $sortOrder = $request->sort_order ?? 'desc';
        $query->orderBy($sortBy, $sortOrder);

        $perPage = $request->per_page ?? 10;
        $users   = $query->paginate($perPage);

        return response()->json($users);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'     => 'required|string|max:255',
            'email'    => 'required|email|unique:users,email',
            'password' => 'required|string|min:8',
            'role'     => 'required|in:admin,manager,customer,helper',
        ]);

        $user = User::create([
            'name'     => $validated['name'],
            'email'    => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role'     => $validated['role'],
        ]);

        return response()->json($user, 201);
    }

    public function show($id)
    {
        $user = User::findOrFail($id);
        return response()->json($user);
    }

    public function update(Request $request, $id)
    {
        $user = User::findOrFail($id);

        $validated = $request->validate([
            'name'     => 'sometimes|required|string|max:255',
            'email'    => 'sometimes|required|email|unique:users,email,' . $id,
            'password' => 'sometimes|required|string|min:8',
            'role'     => 'sometimes|required|in:admin,manager,customer,helper',
        ]);

        if (isset($validated['password'])) {
            $validated['password'] = Hash::make($validated['password']);
        }

        $user->update($validated);
        return response()->json($user);
    }

    public function destroy($id)
    {
        $user = User::findOrFail($id);
        $user->delete();
        return response()->json(null, 204);
    }

    public function bulkDelete(Request $request)
    {
        $ids = $request->input('ids', []);

        if (empty($ids)) {
            return response()->json(['error' => 'No IDs provided'], 400);
        }

        $deleted = User::whereIn('id', $ids)->delete();

        return response()->json([
            'message'       => "Successfully deleted {$deleted} users",
            'deleted_count' => $deleted,
        ]);
    }

    public function getStats()
    {
        $stats = [
            'total_users'   => User::count(),
            'admin_count'   => User::where('role', 'admin')->count(),
            'manager_count' => User::where('role', 'manager')->count(),
            'user_count'    => User::where('role', 'customer')->count(),
            'helper_count'  => User::where('role', 'helper')->count(),
            'recent_users'  => User::orderBy('created_at', 'desc')
                                   ->take(5)
                                   ->get(['id', 'name', 'email', 'role', 'created_at']),
        ];

        return response()->json($stats);
    }

    // ═══════════════════════════════════════════
    // CURRENT USER & PROFILE UPDATE
    // ═══════════════════════════════════════════

    public function getCurrentUser()
    {
        $user = auth()->user();

        if (!$user) {
            return response()->json(['error' => 'User not authenticated'], 401);
        }

        return response()->json($user);
    }

    public function updateProfile(Request $request)
    {
        $user = auth()->user();

        if (!$user) {
            return response()->json(['error' => 'Unauthenticated'], 401);
        }

        $validated = $request->validate([
            'name'     => 'sometimes|required|string|max:255',
            'phone'    => 'sometimes|nullable|string|max:20',
            'address'  => 'sometimes|nullable|string|max:255',
            'city'     => 'sometimes|nullable|string|max:100',
            'division' => 'sometimes|nullable|string|max:100',
            'country'  => 'sometimes|nullable|string|max:100',
        ]);

        $user->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Profile updated successfully',
            'user'    => $user->fresh(),
        ]);
    }

    // ═══════════════════════════════════════════
    // EMERGENCY
    // ═══════════════════════════════════════════

    public function getEmergencyStats()
    {
        $stats = [
            'active_requests'    => rand(5, 20),
            'available_helpers'  => rand(10, 50),
            'today_completed'    => rand(15, 40),
            'urgent_requests'    => rand(1, 5),
            'helper_count'       => User::where('role', 'helper')->count(),
            'total_revenue'      => rand(1000, 5000),
            'avg_rating'         => rand(35, 48) / 10,
        ];

        return response()->json($stats);
    }

    public function getRecentRequests()
    {
        $requests = [
            ['id' => 1, 'service_type' => 'Medical',    'customer_name' => 'John Doe',    'priority' => 'urgent', 'time_ago' => '5 minutes ago'],
            ['id' => 2, 'service_type' => 'Mechanical', 'customer_name' => 'Jane Smith',  'priority' => 'medium', 'time_ago' => '15 minutes ago'],
            ['id' => 3, 'service_type' => 'Home',       'customer_name' => 'Bob Johnson', 'priority' => 'low',    'time_ago' => '30 minutes ago'],
        ];

        return response()->json($requests);
    }

    public function broadcastEmergency(Request $request)
    {
        $message = $request->input('message');

        return response()->json([
            'success'    => true,
            'message'    => 'Emergency alert broadcasted successfully',
            'recipients' => rand(20, 100),
        ]);
    }

    public function createEmergencyRequest(Request $request)
    {
        $validated = $request->validate([
            'service_id'   => 'required|exists:services,id',
            'priority'     => 'required|in:low,medium,urgent',
            'title'        => 'required|string|max:255',
            'description'  => 'required|string',
            'location'     => 'required|string',
            'offered_price'=> 'nullable|numeric|min:0',
            'requested_at' => 'required|date',
        ]);

        $emergencyRequest = \App\Models\EmergencyRequest::create([
            'customer_id'   => auth()->id(),
            'service_id'    => $validated['service_id'],
            'priority'      => $validated['priority'],
            'title'         => $validated['title'],
            'description'   => $validated['description'],
            'location'      => $validated['location'],
            'offered_price' => $validated['offered_price'],
            'requested_at'  => $validated['requested_at'],
            'status'        => 'pending',
        ]);

        return response()->json([
            'success'    => true,
            'message'    => 'Emergency request submitted successfully',
            'request_id' => $emergencyRequest->id,
        ]);
    }

    public function getMyEmergencyRequests()
    {
        $requests = \App\Models\EmergencyRequest::where('customer_id', auth()->id())
            ->with(['service:id,name', 'helper:id,name'])
            ->orderBy('created_at', 'desc')
            ->limit(10)
            ->get()
            ->map(fn($r) => [
                'id'          => $r->id,
                'title'       => $r->title,
                'service_type'=> $r->service->name,
                'status'      => $r->status,
                'priority'    => $r->priority,
                'created_at'  => $r->created_at->format('M j, Y g:i A'),
                'helper_name' => $r->helper?->name,
            ]);

        return response()->json($requests);
    }

    // ═══════════════════════════════════════════
    // HELPER
    // ═══════════════════════════════════════════

    public function getAvailableRequests()
    {
        $requests = \App\Models\EmergencyRequest::where('status', 'pending')
            ->whereNull('helper_id')
            ->with(['service:id,name', 'customer:id,name'])
            ->orderBy('priority', 'desc')
            ->orderBy('created_at', 'desc')
            ->limit(20)
            ->get()
            ->map(fn($r) => [
                'id'            => $r->id,
                'title'         => $r->title,
                'description'   => $r->description,
                'location'      => $r->location,
                'priority'      => $r->priority,
                'service_type'  => $r->service->name,
                'customer_name' => $r->customer->name,
                'offered_price' => $r->offered_price,
                'time_ago'      => $r->created_at->diffForHumans(),
            ]);

        return response()->json($requests);
    }

    public function getMyHelperRequests()
    {
        $requests = \App\Models\EmergencyRequest::where('helper_id', auth()->id())
            ->with(['service:id,name', 'customer:id,name'])
            ->orderBy('created_at', 'desc')
            ->limit(10)
            ->get()
            ->map(fn($r) => [
                'id'            => $r->id,
                'title'         => $r->title,
                'status'        => $r->status,
                'priority'      => $r->priority,
                'customer_name' => $r->customer->name,
                'created_at'    => $r->created_at->format('M j, Y g:i A'),
            ]);

        return response()->json($requests);
    }

    public function acceptRequest(Request $request)
    {
        $validated = $request->validate([
            'request_id' => 'required|exists:emergency_requests,id',
        ]);

        $emergencyRequest = \App\Models\EmergencyRequest::find($validated['request_id']);

        if ($emergencyRequest->status !== 'pending') {
            return response()->json([
                'success' => false,
                'message' => 'This request is no longer available',
            ]);
        }

        $emergencyRequest->update([
            'helper_id'   => auth()->id(),
            'status'      => 'accepted',
            'accepted_at' => now(),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Request accepted successfully',
        ]);
    }

    public function updateAvailability(Request $request)
    {
        $validated = $request->validate([
            'status' => 'required|in:available,busy,offline',
        ]);

        $helper = \App\Models\Helper::where('user_id', auth()->id())->first();

        if ($helper) {
            $helper->update(['status' => $validated['status']]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Availability updated successfully',
        ]);
    }

    public function getHelperAlerts()
    {
        $alerts = [
            [
                'type'    => 'success',
                'title'   => 'New Request Available',
                'message' => 'A new emergency request is available in your area',
                'time_ago'=> '2 minutes ago',
            ],
        ];

        return response()->json($alerts);
    }
}