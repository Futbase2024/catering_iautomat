import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../presentation/pages/auth/login_page.dart';
import '../../presentation/pages/dashboard/dashboard_page.dart';
import '../../presentation/pages/crm/clients_page.dart';
import '../../presentation/pages/events/events_page.dart';
import '../../presentation/pages/menus/menus_page.dart';
import '../../presentation/pages/inventory/inventory_page.dart';
import '../../presentation/pages/kitchen/kitchen_page.dart';
import '../../presentation/pages/logistics/logistics_page.dart';
import '../../presentation/pages/analytics/analytics_page.dart';
import '../layout/main_layout.dart';

final routerProvider = Provider<GoRouter>((ref) {
  return GoRouter(
    initialLocation: '/login',
    routes: [
      GoRoute(
        path: '/login',
        builder: (context, state) => const LoginPage(),
      ),
      ShellRoute(
        builder: (context, state, child) => MainLayout(child: child),
        routes: [
          GoRoute(
            path: '/dashboard',
            builder: (context, state) => const DashboardPage(),
          ),
          GoRoute(
            path: '/crm/clients',
            builder: (context, state) => const ClientsPage(),
          ),
          GoRoute(
            path: '/events',
            builder: (context, state) => const EventsPage(),
          ),
          GoRoute(
            path: '/menus',
            builder: (context, state) => const MenusPage(),
          ),
          GoRoute(
            path: '/inventory',
            builder: (context, state) => const InventoryPage(),
          ),
          GoRoute(
            path: '/kitchen',
            builder: (context, state) => const KitchenPage(),
          ),
          GoRoute(
            path: '/logistics',
            builder: (context, state) => const LogisticsPage(),
          ),
          GoRoute(
            path: '/analytics',
            builder: (context, state) => const AnalyticsPage(),
          ),
        ],
      ),
    ],
  );
});
